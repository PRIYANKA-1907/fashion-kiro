@echo off
echo ========================================
echo    StyleSense - Streamlit Version
echo ========================================
echo.
echo Starting Streamlit app...
echo.
echo The app will open in your browser automatically.
echo.
echo Press Ctrl+C to stop the server.
echo.
python -m streamlit run streamlit_app.py --server.headless true
