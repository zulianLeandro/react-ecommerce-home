import type { Product } from '../../domain/models/Product';
import productsData from '../../data/products.json';

/**
 * Serviço de aplicação responsável por abstrair a origem dos dados.
 * Hoje lê de um JSON local, amanhã pode ser refatorado para usar fetch/axios
 * conectando a uma API REST (CQRS) sem que a UI perceba a mudança.
 */
export class ProductService {
  /**
   * Obtém a lista de produtos simulando latência de rede.
   * @param delay Latência em milissegundos para forçar o carregamento de Skeletons na UI.
   * @returns Promise contendo o array de produtos.
   */
  public static async getProducts(delay: number = 800): Promise<Product[]> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          // Em um cenário real, aqui entraria o DTO mapper se a API divergisse do Domínio.
          const products = productsData as Product[];
          resolve(products);
        } catch (error) {
          reject(new Error('Falha ao processar os dados dos produtos.'));
        }
      }, delay);
    });
  }
}
