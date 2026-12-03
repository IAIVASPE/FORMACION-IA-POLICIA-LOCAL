@echo off
rem Doble clic para revisar el campus antes de subir cambios.
rem Solo lee archivos: no cambia nada.
chcp 65001 >nul
cd /d "%~dp0"
python -c "import sys" >nul 2>nul
if not errorlevel 1 goto conpython
py -c "import sys" >nul 2>nul
if not errorlevel 1 goto conpy
echo No se ha encontrado Python en este ordenador.
echo La revision automatica es opcional: abre docs\index.html con doble clic y prueba tus cambios.
goto fin
:conpython
python revisar_campus.py
goto fin
:conpy
py revisar_campus.py
:fin
echo.
echo Pulsa una tecla para cerrar esta ventana.
pause >nul
