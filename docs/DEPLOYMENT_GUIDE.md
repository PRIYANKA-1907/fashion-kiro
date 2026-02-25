# StyleSense Deployment Guide

## Prerequisites

- Docker & Docker Compose
- Python 3.11+
- Node.js 18+ (for frontend)
- PostgreSQL 15+
- Redis 7+
- AWS/GCP/Azure account (for production)

## Local Development Setup

### 1. Clone Repository
```bash
git clone https://github.com/your-org/stylesense.git
cd stylesense
```

### 2. Environment Configuration
```bash
# Copy environment template
cp .env.example .env

# Edit .env with your credentials
nano .env
```

Required environment variables:
```bash
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/stylesense
REDIS_URL=redis://localhost:6379

# AI Services
GEMINI_API_KEY=your_gemini_key
HUGGINGFACE_TOKEN=your_hf_token
IBM_API_KEY=your_ibm_key
GROQ_API_KEY=your_groq_key

# Storage
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
S3_BUCKET_NAME=stylesense-images

# Security
JWT_SECRET_KEY=your_secret_key
JWT_ALGORITHM=HS256
JWT_EXPIRATION=3600
```

### 3. Start Services with Docker Compose
```bash
docker-compose up -d
```

### 4. Run Database Migrations
```bash
docker-compose exec backend alembic upgrade head
```

### 5. Access Application
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs
- Frontend: http://localhost:3000
- Streamlit: http://localhost:8501

## Production Deployment

### AWS Deployment

#### 1. Infrastructure Setup
```bash
# Install AWS CLI
pip install awscli

# Configure AWS credentials
aws configure

# Create ECS cluster
aws ecs create-cluster --cluster-name stylesense-prod

# Create RDS PostgreSQL instance
aws rds create-db-instance \
  --db-instance-identifier stylesense-db \
  --db-instance-class db.t3.medium \
  --engine postgres \
  --master-username admin \
  --master-user-password YourPassword \
  --allocated-storage 100

# Create ElastiCache Redis cluster
aws elasticache create-cache-cluster \
  --cache-cluster-id stylesense-cache \
  --cache-node-type cache.t3.micro \
  --engine redis \
  --num-cache-nodes 1
```

#### 2. Build and Push Docker Images
```bash
# Build backend image
docker build -t stylesense-backend:latest ./backend

# Tag for ECR
docker tag stylesense-backend:latest \
  123456789.dkr.ecr.us-east-1.amazonaws.com/stylesense-backend:latest

# Push to ECR
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/stylesense-backend:latest
```

#### 3. Deploy to ECS
```bash
# Create task definition
aws ecs register-task-definition --cli-input-json file://task-definition.json

# Create service
aws ecs create-service \
  --cluster stylesense-prod \
  --service-name stylesense-api \
  --task-definition stylesense-backend \
  --desired-count 2 \
  --launch-type FARGATE
```

### Kubernetes Deployment

#### 1. Create Kubernetes Manifests
```yaml
# deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: stylesense-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: stylesense-backend
  template:
    metadata:
      labels:
        app: stylesense-backend
    spec:
      containers:
      - name: backend
        image: stylesense-backend:latest
        ports:
        - containerPort: 8000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: stylesense-secrets
              key: database-url
```

#### 2. Deploy to Kubernetes
```bash
# Apply configurations
kubectl apply -f k8s/

# Check deployment status
kubectl get pods
kubectl get services

# View logs
kubectl logs -f deployment/stylesense-backend
```

## Monitoring Setup

### Prometheus & Grafana
```bash
# Install Prometheus
helm install prometheus prometheus-community/prometheus

# Install Grafana
helm install grafana grafana/grafana

# Access Grafana
kubectl port-forward service/grafana 3000:80
```

### ELK Stack
```bash
# Install Elasticsearch
helm install elasticsearch elastic/elasticsearch

# Install Kibana
helm install kibana elastic/kibana

# Install Logstash
helm install logstash elastic/logstash
```

## Backup & Recovery

### Database Backup
```bash
# Automated daily backups
aws rds create-db-snapshot \
  --db-instance-identifier stylesense-db \
  --db-snapshot-identifier stylesense-backup-$(date +%Y%m%d)

# Restore from backup
aws rds restore-db-instance-from-db-snapshot \
  --db-instance-identifier stylesense-db-restored \
  --db-snapshot-identifier stylesense-backup-20240224
```

### Image Storage Backup
```bash
# S3 versioning (enable in AWS Console)
aws s3api put-bucket-versioning \
  --bucket stylesense-images \
  --versioning-configuration Status=Enabled

# Cross-region replication
aws s3api put-bucket-replication \
  --bucket stylesense-images \
  --replication-configuration file://replication.json
```

## Scaling

### Horizontal Scaling
```bash
# Scale ECS service
aws ecs update-service \
  --cluster stylesense-prod \
  --service stylesense-api \
  --desired-count 5

# Scale Kubernetes deployment
kubectl scale deployment stylesense-backend --replicas=5
```

### Auto-scaling
```yaml
# Kubernetes HPA
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: stylesense-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: stylesense-backend
  minReplicas: 2
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
```

## Troubleshooting

### Common Issues

**Issue: Database connection timeout**
```bash
# Check database connectivity
psql -h your-db-host -U admin -d stylesense

# Verify security groups allow traffic
aws ec2 describe-security-groups --group-ids sg-xxxxx
```

**Issue: High API latency**
```bash
# Check Redis cache
redis-cli ping
redis-cli info stats

# Monitor database queries
SELECT * FROM pg_stat_activity WHERE state = 'active';
```

**Issue: Image upload failures**
```bash
# Check S3 permissions
aws s3 ls s3://stylesense-images/

# Verify IAM role
aws iam get-role --role-name stylesense-s3-role
```

## Health Checks

### API Health Endpoint
```bash
curl http://localhost:8000/health

Response:
{
  "status": "healthy",
  "database": "connected",
  "redis": "connected",
  "ai_services": {
    "gemini": "available",
    "huggingface": "available"
  }
}
```

### Monitoring Endpoints
- Metrics: http://localhost:8000/metrics
- Readiness: http://localhost:8000/ready
- Liveness: http://localhost:8000/alive

