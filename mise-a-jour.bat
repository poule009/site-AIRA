@echo off
cd /d "%~dp0"
git add -A -- . ":(exclude)node_modules" ":(exclude).env*"
git commit -m "Mise a jour du site"
git push
if errorlevel 1 (echo ERREUR : le site n a pas ete envoye. Envoie-moi une capture.) else (echo C est envoye. Le site sera en ligne dans quelques minutes.)
pause
