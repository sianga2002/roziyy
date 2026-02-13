FROM python:3.11
#specifies code base

WORKDIR /app
#create a folder within a container and name it /app

COPY . .
#copy all files from the computer to the container

RUN pip install -r requirements.txt
#run pip install inside the container

CMD ["python", "app.py"]