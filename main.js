console.log("Hello, World!");

function saludar(hola){
    console.log(hola);
}

app.post('/saludar', (req, res) => {
    const { hola } = req.body;
    saludar(hola);
    res.send('Saludo recibido');
});

