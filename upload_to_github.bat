@echo off
echo Initializing Git repository...
git init

echo Adding files...
git add .

echo Committing changes...
git commit -m "Initial commit: N-Queens Visualizer complete project"

echo Renaming branch to main...
git branch -M main

echo Adding remote repository...
git remote add origin https://github.com/Sarthaksaini03/N-Queens-problem1.git

echo Pushing to GitHub...
git push -u origin main

echo.
echo Process complete! Press any key to exit.
pause
