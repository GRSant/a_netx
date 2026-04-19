#!/bin/bash
# import_db.sh - Import database data into MongoDB
# Run: bash import_db.sh

echo "Importing database data..."

# Check if mongoimport exists
if ! command -v mongoimport &> /dev/null; then
    echo "mongoimport not found. Installing mongodb-tools..."
    echo "Run: sudo apt-get install -y mongodb-database-tools"
    exit 1
fi

# Import each collection from the JSON export
python3 -c "
import json
import subprocess

with open('database/db_export.json', 'r') as f:
    data = json.load(f)

for collection, docs in data.items():
    if docs:
        # Write temp file for import
        with open(f'/tmp/{collection}.json', 'w') as f:
            for doc in docs:
                f.write(json.dumps(doc) + '\n')
        # Import
        result = subprocess.run([
            'mongoimport',
            '--db', 'netx_production',
            '--collection', collection,
            '--file', f'/tmp/{collection}.json',
            '--drop'
        ], capture_output=True, text=True)
        print(f'{collection}: {len(docs)} docs imported')
        if result.returncode != 0:
            print(f'  Error: {result.stderr}')
    else:
        print(f'{collection}: empty, skipping')
"

echo "Done!"
