#!/bin/bash
# start.sh - Start the NextWave Marine server
# Run: bash start.sh

echo "Starting NextWave Marine..."

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python3 not found"
    exit 1
fi

# Install dependencies
echo "Installing Python dependencies..."
pip3 install -r backend/requirements.txt -q

# Start server
echo "Starting server on port 8000..."
cd backend
uvicorn server:app --host 0.0.0.0 --port 8000
