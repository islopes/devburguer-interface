import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

import { useCart } from '../../hooks/CartContext'
import { api } from '../../services/api'
import { formtPrice } from '../../utils/formatPrice'

import { Button } from "../Button";
import { Container } from "./styles";


export function CartResume() {
  const [finalPrice, setFinalPrice] = useState(0);
  const [deliveryTax] = useState(500);

  const navigate = useNavigate();

  const { cartProducts, clearCart } = useCart()

  useEffect(() => {
    const sumAllItems = cartProducts.reduce((acc, current) => {
      return current.price * current.quantity + acc;
    }, 0);

    setFinalPrice(sumAllItems)
  }, [cartProducts])

  const submitOrder = async () => {
    const products = cartProducts.map((product) => {
      return { id: product.id, quantity: product.quantity, price: product.price };
    });
    try {
      const { data } = await api.post("/create-payment-intent", { products })

      navigate('/checkout', {
        state: data,
      });
    } catch {
      toast.error('Erro, Tente novamente', {
        posição: "top-rigth",
        autoClose: 5000,
        ocultarBarraDeProgresso: false,
        fecharAoClicar: false,
        pauseOnHover: true,
        progresso: undefined,
        theme: "ligth "
      });

    }

  };
  return (
    <div>
      <Container>
        <div className="Container-top">
          <h2 className="title">Resumo do pedido</h2>
          <p className="items">Itens</p>
          <p className="items-price">{formtPrice(finalPrice)}</p>
          <p className="delivery-tax">Taxa de Entrega</p>
          <p className="delivery-tax-price">{formtPrice(deliveryTax)}</p>
        </div>
        <div className="Container-bottom">
          <p>Total</p>
          <p>{formtPrice(finalPrice + deliveryTax)}</p>
        </div>


      </Container>
      <Button onClick={submitOrder}>Finalizar pedido</Button>
    </div>

  )
}