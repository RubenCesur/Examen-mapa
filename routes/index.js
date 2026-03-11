import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

router.get('/', (req, res) => {
    const rutaArchivo = path.join(__dirname, '../public/data/monumentos.geojson');
    
    let monumentos = [];
    try {
        if (fs.existsSync(rutaArchivo)) {
            const contenido = fs.readFileSync(rutaArchivo, 'utf-8');
            const json = JSON.parse(contenido);
            monumentos = json.features || [];
        }
    } catch (e) {
        console.error("Error al cargar GeoJSON:", e);
    }

    res.render('index', { 
        title: 'Examen2DAW - Monumentos', 
        lugares: monumentos 
    });
});

export default router;