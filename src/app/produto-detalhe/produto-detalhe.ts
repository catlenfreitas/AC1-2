import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-produto-detalhe',
  standalone: false,
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.css'
})
export class ProdutoDetalhe implements OnInit {
   produto: any;

  produtos = [
    { id: 1, nome: 'Camiseta Sustentável', preco: 79.9, descricao: 'Feita de algodão orgânico.', emEstoque: true },
    { id: 2, nome: 'Mochila Eco', preco: 199.0, descricao: 'Produzida com materiais reciclados.', emEstoque: true },
    { id: 3, nome: 'Caneca Reutilizável', preco: 39.5, descricao: 'Ideal para bebidas quentes e frias.', emEstoque: true }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = this.produtos.find(p => p.id === id);
  }


}
