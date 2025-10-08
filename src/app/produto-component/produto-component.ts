import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-produto-component',
  standalone: false,
  templateUrl: './produto-component.html',
  styleUrl: './produto-component.css'
})
export class ProdutoComponent {
  constructor(private router: Router) {}

  produtos = [
    { id: 1, nome: 'Camiseta Sustentável', preco: 79.9, descricao: 'Feita de algodão orgânico.', emEstoque: true },
    { id: 2, nome: 'Mochila Eco', preco: 199.0, descricao: 'Produzida com materiais reciclados.', emEstoque: true },
    { id: 3, nome: 'Caneca Reutilizável', preco: 39.5, descricao: 'Ideal para bebidas quentes e frias.', emEstoque: true }
  ];

  comprar(id: number) {
    this.router.navigate(['/produto-detalhe', id]);

  }

}
