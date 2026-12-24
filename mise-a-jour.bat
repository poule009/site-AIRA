@echo off
cd /d "%~dp0"
rem Le site publie est le dossier docs : on le reconstruit a chaque envoi.
call npx vite build --outDir docs --emptyOutDir
if errorlevel 1 (echo ERREUR : le site n a pas pu etre construit. Envoie-moi une capture. & pause & exit /b 1)
copy /y docs\index.html docs\404.html >nul
git add -A -- . ":(exclude)node_modules" ":(exclude).env*"
git commit -m "Mise a jour du site"
git push
if errorlevel 1 (echo ERREUR : le site n a pas ete envoye. Envoie-moi une capture.) else (echo C est envoye. Le site sera en ligne dans quelques minutes.)
pause
