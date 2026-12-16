require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PRIVATE_APP_ACCESS = process.env.PRIVATE_APP_TOKEN;
const OBJECT_TYPE = process.env.CUSTOM_OBJECT_TYPE;

app.get('/', async (req, res) => {
    const houseplants = `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE}?properties=name,species,light_requirement`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };

    try {
        const resp = await axios.get(houseplants, { headers });
        const data = resp.data.results;
        res.render('homepage', { title: 'Houseplants | Integrating With HubSpot I Practicum', data });
    } catch (error) {
        console.error(error);
        res.status(500).send('Could not load the houseplants.');
    }
});

app.get('/update-cobj', (req, res) => {
    res.render('updates', { title: 'Update Custom Object Form | Integrating With HubSpot I Practicum' });
});

app.post('/update-cobj', async (req, res) => {
    const newPlant = {
        properties: {
            name: req.body.name,
            species: req.body.species,
            light_requirement: req.body.light_requirement
        }
    };

    const createPlant = `https://api.hubapi.com/crm/v3/objects/${OBJECT_TYPE}`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };

    try {
        await axios.post(createPlant, newPlant, { headers });
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send('Could not create the houseplant.');
    }
});

app.listen(3000, () => console.log('Listening on http://localhost:3000'));