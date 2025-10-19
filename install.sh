#!/bin/bash
echo "Installing Curling Game Analysis Platform MVP..."
echo

echo "Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "Error installing dependencies!"
    exit 1
fi

echo
echo "Installation complete!"
echo
echo "To start the development server, run:"
echo "  npm run dev"
echo
echo "The application will be available at http://localhost:3000"
echo
