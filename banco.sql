CREATE DATABASE canalDenuncia;
USE canalDenuncia;

CREATE TABLE denuncia (
    denunciaId INT PRIMARY KEY AUTO_INCREMENT,
    tipoDenuncia ENUM('anonimo', 'identificado') NOT NULL,
    descOcorrencia VARCHAR (350) NOT NULL, 
    localOcorrencia VARCHAR(255) NOT NULL,
    dataOcorrencia DATETIME NOT NULL, 
	tipoCRIME ENUM (
        'assedio',
        'vandalismo',
        'trafico',
        'roubo',
        'discIdeologica',
        'ameaca',
        'discRacismo',
        'estelionato',
        'agressaofis',
        'bullyng',
        'cyberBullyng',
        'cyberCrimes',
        'assassinato',
        'outros'),
        arquivoProva LONGBLOB NULL
);

CREATE TABLE denunciante (
    denuncianteId INT PRIMARY KEY AUTO_INCREMENT,
    nomeDenunciante VARCHAR(255),
    telefone int(11),
    email VARCHAR(255) NOT NULL 
    );
    
    CREATE TABLE denuncia_denunciante (
    denunciaDenuncianteId int primary key auto_increment,
    denunciaId int,
    denuncianteId int null,
    CONSTRAINT fkDenuncia 
    FOREIGN KEY (denunciaId)     
    REFERENCES denuncia(denunciaId), 
    
            CONSTRAINT fkDenunciante
    FOREIGN KEY (denuncianteId)     
    REFERENCES denunciante(denuncianteId)
    );