import type { Product } from '../../domain/models/Product';
import productsData from '../../data/products.json';
 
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
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
          reject(new Error('Falha ao processar os dados dos produtos.'));
        }
      }, delay);
    });
  }
}
