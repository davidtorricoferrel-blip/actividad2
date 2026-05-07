DROP DATABASE IF EXISTS iris_computer;
CREATE DATABASE iris_computer;
USE iris_computer;

CREATE TABLE categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL UNIQUE
);

INSERT INTO categorias (nombre) VALUES
  ('todos'),
  ('laptop'),
  ('gabinete'),
  ('Maus y teclado'),
  ('Tarjeta grafica');

CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  img VARCHAR(255) NOT NULL,
  categoria_id INT NOT NULL,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

INSERT INTO productos (nombre, precio, stock, img, categoria_id) VALUES
  ('Pantalla snagdragon', 1500, 300, 'Imagenes2/monitor.jfif', 1),
  ('Laptop Victus', 7580, 300, 'Imagenes4/laptop victus.jfif', 2),
  ('Laptop Acer', 6450, 300, 'Imagenes4/laptop acer.jfif', 2),
  ('Laptop ASUS', 8900, 300, 'Imagenes4/laptop asus.jpg', 2),
  ('Laptop MSI', 7430, 300, 'Imagenes4/laptop msi.jfif', 2),
  ('Laptop Samsung', 7000, 300, 'Imagenes4/laptop samsung.jpg', 2),
  ('Audífonos', 80, 500, 'Imagenes1/audifonos.jfif', 4),
  ('Gabinete NZXT', 1200, 200, 'Imagenes4/gabinete.jfif', 3),
  ('Gabinete Corsair', 900, 200, 'Imagenes4/gabinete2.jfif', 3),
  ('Gabinete Cooler Master', 1320, 200, 'Imagenes4/gabinete3.jfif', 3),
  ('Gabinete Thermaltake', 1420, 200, 'Imagenes4/gabinete4.jfif', 3),
  ('Gabinete Deepcool', 1230, 200, 'Imagenes4/gabinete5.jfif', 3),
  ('Tarjeta Grafica 4060 ti', 4560, 300, 'Imagenes3/tarjeta.jfif', 5),
  ('Teclados snagdragon', 130, 100, 'Imagenes1/teclado.jfif', 4),
  ('Maus snagdragon', 50, 700, 'Imagenes1/maus.jfif', 4);

CREATE TABLE ordenes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  total DECIMAL(10,2) NOT NULL,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orden_detalle (
  id INT AUTO_INCREMENT PRIMARY KEY,
  orden_id INT NOT NULL,
  producto_id INT NOT NULL,
  cantidad INT NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (orden_id) REFERENCES ordenes(id),
  FOREIGN KEY (producto_id) REFERENCES productos(id)
);

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  rol ENUM('admin','usuario') NOT NULL DEFAULT 'usuario',
  fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Usuario admin por defecto (contraseña: admin123)
INSERT INTO usuarios (nombre, email, password, rol) VALUES
  ('Administrador', 'admin@iris.com', '$2b$10$.Ntb0MIKphHleO.YytTH8e2hmtaPoGjTAFIusf93dJ4laC5LXeBK.', 'admin'),
  ('Usuario Demo', 'usuario@iris.com', '$2b$10$.Ntb0MIKphHleO.YytTH8e2hmtaPoGjTAFIusf93dJ4laC5LXeBK.', 'usuario');
