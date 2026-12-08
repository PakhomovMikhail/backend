const express =  require ('express');
const Database = require('better-sqlite3');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

const db = new Database("C:\\Users\\Admin\\OneDrive\\Рабочий стол\\Зелёный слоник\\еруеркеруекр")

app.post('/', (req,res) => {
    const {name, description} = req.body;

    const sql = db.prepare(`insert into tasks (name, description, created_at) values (?, ?, datetime('now'))`)

    const result = sql.run(name,  description);
    res.status(201).json(result);

});

app.get('/', (req,res) => {

    const sql = db.prepare("select * from tasks");
    const tasks = sql.all();
    res.json(tasks);

});

app.listen(PORT, () => console.log ("Server running in 3000 port"));

