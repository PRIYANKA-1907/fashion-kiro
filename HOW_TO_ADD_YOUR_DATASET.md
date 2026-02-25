# 📊 How to Add Your Own Dataset to StyleSense

## Complete Guide for Integrating Your Custom Fashion Dataset

---

## 🎯 OVERVIEW

This guide will show you how to add your own fashion dataset to the StyleSense project. You can add datasets in multiple formats:

1. **Python Dictionary** (like current format)
2. **CSV File** (Excel/Google Sheets export)
3. **JSON File** (structured data)
4. **Database** (SQLite/PostgreSQL)

---

## 📁 CURRENT DATASET STRUCTURE

The project currently uses a Python dictionary in `backend/outfit_dataset.py`:

```python
OUTFIT_DATASET = {
    "occasion": {
        "budget_level": [
            {
                "id": "unique_id",
                "top": "Top clothing item",
                "bottom": "Bottom clothing item",
                "footwear": "Shoes/footwear",
                "accessories": "Accessories",
                "style": "Style type",
                "colors": ["color1", "color2"],
                "season": ["season1", "season2"]
            }
        ]
    }
}
```

### **Required Fields:**
- `id`: Unique identifier (e.g., "party_low_1")
- `top`: Top clothing item description
- `bottom`: Bottom clothing item description
- `footwear`: Footwear description
- `accessories`: Accessories description

### **Optional Fields:**
- `style`: Style type (casual, formal, traditional, etc.)
- `colors`: List of colors in the outfit
- `season`: List of seasons (spring, summer, fall, winter, all)

### **Occasions Supported:**
- party
- office
- wedding
- casual
- date
- formal
- beach
- sports

### **Budget Levels:**
- low
- medium
- high

---

## 🔧 METHOD 1: ADD TO EXISTING PYTHON FILE

### **Step 1: Open the Dataset File**

Navigate to: `backend/outfit_dataset.py`

### **Step 2: Add Your Outfits**

Add your outfits to the appropriate occasion and budget level:

```python
"party": {
    "low": [
        # Add your outfit here
        {
            "id": "party_low_4",
            "top": "Your top item",
            "bottom": "Your bottom item",
            "footwear": "Your footwear",
            "accessories": "Your accessories",
            "style": "casual",
            "colors": ["blue", "white"],
            "season": ["spring", "summer"]
        }
    ]
}
```

### **Step 3: Save and Restart Backend**

```bash
# Stop backend (Ctrl+C)
# Restart backend
cd backend
python -m uvicorn main:app --reload
```

---

## 📊 METHOD 2: IMPORT FROM CSV FILE

If you have your dataset in Excel or CSV format, follow these steps:

### **Step 1: Prepare Your CSV File**

Create a CSV file with these columns:

```csv
id,occasion,budget,top,bottom,footwear,accessories,style,colors,season
party_low_1,party,low,Black T-Shirt,Blue Jeans,White Sneakers,Watch,casual,"black,blue,white","spring,summer"
office_med_1,office,medium,Blue Shirt,Grey Pants,Black Shoes,Belt,formal,"blue,grey,black","all"
```

**Column Descriptions:**
- `id`: Unique identifier
- `occasion`: party/office/wedding/casual/date/formal/beach/sports
- `budget`: low/medium/high
- `top`: Top clothing item
- `bottom`: Bottom clothing item
- `footwear`: Footwear
- `accessories`: Accessories
- `style`: Style type
- `colors`: Comma-separated colors
- `season`: Comma-separated seasons

### **Step 2: Save CSV File**

Save your CSV file as: `backend/my_dataset.csv`

### **Step 3: Create Import Script**

Create a new file: `backend/import_csv_dataset.py`

```python
import csv
import json

def csv_to_dataset(csv_file):
    """Convert CSV file to Python dataset format"""
    dataset = {
        "party": {"low": [], "medium": [], "high": []},
        "office": {"low": [], "medium": [], "high": []},
        "wedding": {"low": [], "medium": [], "high": []},
        "casual": {"low": [], "medium": [], "high": []},
        "date": {"low": [], "medium": [], "high": []},
        "formal": {"low": [], "medium": [], "high": []},
        "beach": {"low": [], "medium": [], "high": []},
        "sports": {"low": [], "medium": [], "high": []}
    }
    
    with open(csv_file, 'r', encoding='utf-8') as file:
        reader = csv.DictReader(file)
        for row in reader:
            outfit = {
                "id": row['id'],
                "top": row['top'],
                "bottom": row['bottom'],
                "footwear": row['footwear'],
                "accessories": row['accessories'],
                "style": row['style'],
                "colors": row['colors'].split(',') if row['colors'] else [],
                "season": row['season'].split(',') if row['season'] else []
            }
            
            occasion = row['occasion'].lower()
            budget = row['budget'].lower()
            
            if occasion in dataset and budget in dataset[occasion]:
                dataset[occasion][budget].append(outfit)
    
    return dataset

# Convert CSV to Python dictionary
if __name__ == "__main__":
    dataset = csv_to_dataset('my_dataset.csv')
    
    # Save as Python file
    with open('outfit_dataset_new.py', 'w', encoding='utf-8') as f:
        f.write('# Auto-generated from CSV\n\n')
        f.write('OUTFIT_DATASET = ')
        f.write(json.dumps(dataset, indent=4))
    
    print("✅ Dataset converted successfully!")
    print(f"Total outfits: {sum(len(outfits) for occasion in dataset.values() for outfits in occasion.values())}")
```

### **Step 4: Run Import Script**

```bash
cd backend
python import_csv_dataset.py
```

### **Step 5: Replace Old Dataset**

```bash
# Backup old dataset
cp outfit_dataset.py outfit_dataset_backup.py

# Use new dataset
cp outfit_dataset_new.py outfit_dataset.py
```

### **Step 6: Restart Backend**

```bash
python -m uvicorn main:app --reload
```

---

## 📄 METHOD 3: IMPORT FROM JSON FILE

If you have a JSON file:

### **Step 1: Prepare JSON File**

Create `backend/my_dataset.json`:

```json
{
  "party": {
    "low": [
      {
        "id": "party_low_1",
        "top": "Black T-Shirt",
        "bottom": "Blue Jeans",
        "footwear": "White Sneakers",
        "accessories": "Watch",
        "style": "casual",
        "colors": ["black", "blue", "white"],
        "season": ["spring", "summer"]
      }
    ],
    "medium": [],
    "high": []
  },
  "office": {
    "low": [],
    "medium": [],
    "high": []
  }
}
```

### **Step 2: Create Import Script**

Create `backend/import_json_dataset.py`:

```python
import json

def json_to_dataset(json_file):
    """Convert JSON file to Python dataset format"""
    with open(json_file, 'r', encoding='utf-8') as file:
        dataset = json.load(file)
    return dataset

# Convert JSON to Python dictionary
if __name__ == "__main__":
    dataset = json_to_dataset('my_dataset.json')
    
    # Save as Python file
    with open('outfit_dataset_new.py', 'w', encoding='utf-8') as f:
        f.write('# Auto-generated from JSON\n\n')
        f.write('OUTFIT_DATASET = ')
        f.write(json.dumps(dataset, indent=4))
    
    print("✅ Dataset converted successfully!")
    print(f"Total outfits: {sum(len(outfits) for occasion in dataset.values() for outfits in occasion.values())}")
```

### **Step 3: Run Import**

```bash
cd backend
python import_json_dataset.py
cp outfit_dataset_new.py outfit_dataset.py
python -m uvicorn main:app --reload
```

---

## 🗄️ METHOD 4: USE DATABASE (ADVANCED)

For large datasets, use a database:

### **Step 1: Install SQLite**

```bash
pip install sqlite3
```

### **Step 2: Create Database Schema**

Create `backend/create_database.py`:

```python
import sqlite3

def create_database():
    conn = sqlite3.connect('outfits.db')
    cursor = conn.cursor()
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS outfits (
            id TEXT PRIMARY KEY,
            occasion TEXT NOT NULL,
            budget TEXT NOT NULL,
            top TEXT NOT NULL,
            bottom TEXT NOT NULL,
            footwear TEXT NOT NULL,
            accessories TEXT,
            style TEXT,
            colors TEXT,
            season TEXT
        )
    ''')
    
    conn.commit()
    conn.close()
    print("✅ Database created successfully!")

if __name__ == "__main__":
    create_database()
```

### **Step 3: Import CSV to Database**

Create `backend/csv_to_database.py`:

```python
import sqlite3
import csv

def import_csv_to_db(csv_file):
    conn = sqlite3.connect('outfits.db')
    cursor = conn.cursor()
    
    with open(csv_file, 'r', encoding='utf-8') as file:
        reader = csv.DictReader(file)
        for row in reader:
            cursor.execute('''
                INSERT OR REPLACE INTO outfits 
                (id, occasion, budget, top, bottom, footwear, accessories, style, colors, season)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ''', (
                row['id'], row['occasion'], row['budget'],
                row['top'], row['bottom'], row['footwear'],
                row['accessories'], row['style'], row['colors'], row['season']
            ))
    
    conn.commit()
    conn.close()
    print("✅ Data imported to database!")

if __name__ == "__main__":
    import_csv_to_db('my_dataset.csv')
```

### **Step 4: Update Backend to Use Database**

Modify `backend/main.py` to query database instead of dictionary.

---

## 🎨 DATASET TEMPLATE

### **CSV Template**

Download or create: `dataset_template.csv`

```csv
id,occasion,budget,top,bottom,footwear,accessories,style,colors,season
party_low_1,party,low,Black T-Shirt,Blue Jeans,White Sneakers,Watch,casual,"black,blue,white","spring,summer"
party_low_2,party,low,White Shirt,Black Pants,Brown Shoes,Belt,casual,"white,black,brown","all"
office_med_1,office,medium,Blue Shirt,Grey Pants,Black Shoes,Tie,formal,"blue,grey,black","all"
wedding_high_1,wedding,high,Designer Sherwani,Silk Pajama,Embroidered Jutti,Turban,traditional,"blue,gold","all"
```

### **JSON Template**

```json
{
  "party": {
    "low": [
      {
        "id": "party_low_1",
        "top": "Black T-Shirt",
        "bottom": "Blue Jeans",
        "footwear": "White Sneakers",
        "accessories": "Watch",
        "style": "casual",
        "colors": ["black", "blue", "white"],
        "season": ["spring", "summer"]
      }
    ]
  }
}
```

---

## 🔍 VERIFY YOUR DATASET

After adding your dataset, verify it works:

### **Step 1: Check API Endpoint**

Visit: `http://localhost:8000/outfits/stats`

Should show:
```json
{
  "total_outfits": 75,
  "occasions": ["party", "office", ...],
  "budget_levels": ["low", "medium", "high"],
  "styles": ["casual", "formal", ...],
  "colors": ["black", "blue", ...]
}
```

### **Step 2: Browse Outfits**

Visit: `http://localhost:8000/outfits/browse?occasion=party&budget=low`

### **Step 3: Test Recommendations**

Open frontend and test outfit recommendations.

---

## 📝 EXAMPLE: ADDING 10 NEW OUTFITS

### **Option A: Direct Python Edit**

Edit `backend/outfit_dataset.py`:

```python
"party": {
    "low": [
        # Existing outfits...
        
        # Your new outfits
        {
            "id": "party_low_new_1",
            "top": "Red Graphic Tee",
            "bottom": "Black Skinny Jeans",
            "footwear": "Red Sneakers",
            "accessories": "Gold Chain, Watch",
            "style": "streetwear",
            "colors": ["red", "black"],
            "season": ["all"]
        },
        {
            "id": "party_low_new_2",
            "top": "Denim Jacket over White Tee",
            "bottom": "Light Blue Jeans",
            "footwear": "White Converse",
            "accessories": "Sunglasses, Backpack",
            "style": "casual",
            "colors": ["blue", "white"],
            "season": ["spring", "fall"]
        }
        # Add 8 more...
    ]
}
```

### **Option B: CSV Import**

Create `my_new_outfits.csv`:

```csv
id,occasion,budget,top,bottom,footwear,accessories,style,colors,season
party_low_new_1,party,low,Red Graphic Tee,Black Skinny Jeans,Red Sneakers,Gold Chain,streetwear,"red,black","all"
party_low_new_2,party,low,Denim Jacket,Light Blue Jeans,White Converse,Sunglasses,casual,"blue,white","spring,fall"
```

Then run the import script.

---

## 🚀 QUICK START GUIDE

### **For CSV Users:**

1. Create your CSV file with outfit data
2. Save as `backend/my_dataset.csv`
3. Run: `python backend/import_csv_dataset.py`
4. Replace: `cp backend/outfit_dataset_new.py backend/outfit_dataset.py`
5. Restart backend: `python -m uvicorn main:app --reload`

### **For JSON Users:**

1. Create your JSON file with outfit data
2. Save as `backend/my_dataset.json`
3. Run: `python backend/import_json_dataset.py`
4. Replace: `cp backend/outfit_dataset_new.py backend/outfit_dataset.py`
5. Restart backend: `python -m uvicorn main:app --reload`

### **For Direct Edit:**

1. Open `backend/outfit_dataset.py`
2. Add your outfits to the appropriate section
3. Save file
4. Restart backend (auto-reloads if using --reload flag)

---

## ✅ VALIDATION CHECKLIST

Before deploying your dataset:

- [ ] All outfits have unique IDs
- [ ] All required fields are filled (id, top, bottom, footwear, accessories)
- [ ] Occasions are valid (party, office, wedding, casual, date, formal, beach, sports)
- [ ] Budget levels are valid (low, medium, high)
- [ ] Colors are in list format
- [ ] Seasons are in list format
- [ ] No duplicate IDs
- [ ] Descriptions are clear and detailed
- [ ] Backend restarts without errors
- [ ] API endpoints return data correctly
- [ ] Frontend displays outfits properly

---

## 🛠️ TROUBLESHOOTING

### **Problem: Backend won't start**
- Check Python syntax in outfit_dataset.py
- Ensure all brackets and quotes are closed
- Look for trailing commas

### **Problem: Outfits not showing**
- Verify occasion and budget names match exactly
- Check that outfit structure matches template
- Restart backend server

### **Problem: CSV import fails**
- Check CSV encoding (should be UTF-8)
- Verify column names match exactly
- Check for special characters

### **Problem: Missing outfits**
- Check API: `http://localhost:8000/outfits/stats`
- Verify outfit IDs are unique
- Check occasion/budget spelling

---

## 📞 NEED HELP?

If you need assistance:

1. Check the current dataset format in `backend/outfit_dataset.py`
2. Verify your data matches the structure
3. Test with a small dataset first (5-10 outfits)
4. Check backend logs for errors
5. Use the API endpoints to verify data

---

## 🎯 BEST PRACTICES

1. **Start Small**: Add 5-10 outfits first to test
2. **Use Templates**: Follow the provided CSV/JSON templates
3. **Unique IDs**: Use format like `{occasion}_{budget}_{number}`
4. **Detailed Descriptions**: Be specific about clothing items
5. **Test Frequently**: Test after each batch of additions
6. **Backup**: Keep a backup of your original dataset
7. **Version Control**: Use git to track changes

---

## 📊 DATASET STATISTICS

Current dataset includes:
- **60+ outfits** across all categories
- **8 occasions** covered
- **3 budget levels** per occasion
- **Multiple styles** (casual, formal, traditional, streetwear, minimalist)
- **Seasonal variations** for appropriate recommendations

Your dataset can be as large or small as needed!

---

## 🎉 SUCCESS!

Once your dataset is added:
- ✅ Backend will use your outfits for recommendations
- ✅ AI will reference your dataset as fallback
- ✅ Users will see your custom outfit suggestions
- ✅ All features will work with your data

---

**Last Updated:** February 24, 2026  
**Version:** 1.0  
**Status:** Ready to Use
