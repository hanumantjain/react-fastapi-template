#! /bin/bash

# Navigate to client directory and install dependencies
if [ -d "client" ]; then 
    echo "Entering client directory ..."
    cd client
    echo "Installing client dependencies ..."
    npm install
    cd ..
else
    echo "Client directory not found"
fi

# Navigate to server directory and install dependencies
if [ -d "server" ]; then
    echo "Entering server directory ..."
    cd server
    echo "create virtual environment ..."
    python -m venv venv
    echo "activating virtual environment ..."
    source venv/bin/activate
    echo "installing server dependencies ..."
    pip install -r requirements.txt
    cd ..
else
    echo "Server directory not found"
fi

echo "Installation complete"