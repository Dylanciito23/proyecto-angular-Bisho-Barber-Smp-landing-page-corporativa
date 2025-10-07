import { Injectable } from '@angular/core';

export interface Product{
  id: number;
  nombre:string;
  descripcion: string;
  precio: number;
  imagen: string;
}

@Injectable({
  providedIn: 'root'
})

export class Products {
  
  private products:Product[] = [
    {
      id: 1,
      nombre: 'Mid Fade + Tinte',
      descripcion : 'El mid fade simboliza equilibrio y estilo. Su degradado a media altura refleja confianza, cuidado personal y modernidad. Es el corte de quien busca destacar con elegancia sin perder frescura ni carácter.',
      precio:  75,
      imagen: '/img/corteblanco.jpg'
    },
    {
      id: 2,
      nombre: 'Mohicano',
      descripcion: 'El mohicano es más que un corte: es una declaración de actitud. Representa rebeldía, libertad y el valor de ser diferente. Es para quienes no temen destacar, romper esquemas y llevar su esencia con orgullo.',
      precio: 25,
      imagen: '/img/cortecrop.jpg'
    },
    {
      id: 3,
      nombre: 'Mid Fade',
      descripcion: 'El mid fade es el punto perfecto entre lo clásico y lo moderno. Su degradado a media altura transmite limpieza, seguridad y estilo sin esfuerzo. Es el corte de quien cuida los detalles y deja que su presencia hable por sí sola.',
      precio: 25,
      imagen: '/img/cortefade.jpg'
    },
   {
      id: 4,
      nombre: 'Low Taper',
      descripcion: 'El fade comprimido proyecta sutileza y precisión. Su degradado bajo y limpio resalta la forma natural del rostro, mostrando elegancia sin exagerar. Es el corte de quien valora la simpleza con un toque de distinción.',
      precio: 30,
      imagen: '/img/fadecomprimido.png'
   }
  ]
  constructor(){}
  getProducts():Product[]{
    return this.products;
  }
}