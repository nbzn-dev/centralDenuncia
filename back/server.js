const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Rota para cadastrar uma nova denúncia
app.post('/api/denuncias', (req, res) => {
    const {
        tipo_relato,
        id_tipo_fk,
        descricao_ocorrencia,
        local_ocorrencia,
        data_hora_ocorrencia,
        nome_completo,
        email,
        telefone
    } = req.body;

    // Gerar um protocolo aleatório (exemplo simples)
    const protocolo = Math.random().toString(36).substring(2, 12).toUpperCase();

    const denunciaQuery = `
        INSERT INTO Denuncia (tipo_relato, id_tipo_fk, descricao_ocorrencia, local_ocorrencia, data_hora_ocorrencia, protocolo)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(denunciaQuery, [
        tipo_relato,
        id_tipo_fk,
        descricao_ocorrencia,
        local_ocorrencia,
        data_hora_ocorrencia || null,
        protocolo
    ], (err, result) => {
        if (err) {
            console.error('Erro ao inserir denúncia:', err);
            return res.status(500).json({ error: 'Erro ao registrar denúncia.' });
        }

        const id_denuncia = result.insertId;
        // Se o relato for identificado, insere também o denunciante
        if (tipo_relato === 'identificado') {
            const denuncianteQuery = `
                INSERT INTO Denunciante (id_denuncia_fk, nome_completo, email, telefone)
                VALUES (?, ?, ?, ?)
            `;
            db.query(denuncianteQuery, [id_denuncia, nome_completo, email, telefone || null], (err2) => {
                if (err2) {
                    console.error('Erro ao inserir denunciante:', err2);
                    return res.status(500).json({ error: 'Erro ao salvar dados do denunciante.' });
                }

                res.json({ message: 'Denúncia registrada com sucesso!', protocolo });
            });
        } else {
            res.json({ message: 'Denúncia registrada com sucesso!', protocolo });
        }
    });
});

app.post('/api/denuncias', (req, res) => {
   res.json({ message: 'Servidor OK!' });
});


app.listen(PORT, () => {
    console.log(`Servidor backend rodando em http://localhost:${PORT}`);
});