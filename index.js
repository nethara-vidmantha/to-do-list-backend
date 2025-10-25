import express from 'express';
import mongoose from 'mongoose';
import Task from './models/task.js';

const app = express();

app.use(express.json());

const connectionString = "mongodb+srv://admintodo:123@cluster0.b3qhjdo.mongodb.net/?appName=Cluster0";

mongoose.connect(connectionString)
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((error) => {
    console.error("Database connection failed");
  });


app.post('/', 
    (req, res) => {
        const task = new Task(
            {
                title: req.body.title,
                description: req.body.description
            }
        )
        task.save()
        .then(() => {
            res.json({message: "Task added successfully"});
            console.log("Task added successfully");
        })
        .catch((error) => {
            res.json({message: "Error adding task"});
            console.error("Error adding task:", error);
        });

    }
);

app.get('/',
    (req, res) => {
        Task.find()
        .then((tasks) => {
            res.json(tasks);
        })
        .catch((error) => {
            res.json({message: "Error retrieving tasks"});
            console.error("Error retrieving tasks:", error);
        });
    }
);

app.listen(5000, () => {
  console.log('Server started');
});

