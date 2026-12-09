@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo === Publicando o quiz no GitHub ===
if not exist ".git" (
  git init
  git branch -M main
  git remote add origin https://github.com/fernandopgborges/quiz-muppets.git
)
git pull origin main --no-edit 2>nul
git add index.html styles.css script.js README.md img
git add -u
git commit -m "Atualiza o quiz"
git push -u origin main
if errorlevel 1 (echo. & echo Falhou o push. Verifique se esta logado no GitHub. & pause & exit /b 1)
echo.
echo Pronto! Em 1-2 minutos: https://fernandopgborges.github.io/quiz-muppets/
pause
