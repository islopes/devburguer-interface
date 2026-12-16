import '../styles.css';
import {
    PaymentElement,
    useStripe,
    useElements
} from "@stripe/react-stripe-js";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from '../../../hooks/CartContext';
import { api } from '../../../services/api';
import { toast } from 'react-toastify';

export function CheckoutForm() {
    const stripe = useStripe();
    const elements = useElements();
    const { cartProducts, clearCart } = useCart()
    const navigate = useNavigate();

    // Pega os dados passados pelo navigate/rotas, se houver
    const location = useLocation();
    const dpmCheckerLink = location.state?.dpmCheckerLink;

    const [message, setMessage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) {
            console.error("Stripe ou Elements com falha, tente novamente");
            return;
        }

        setIsLoading(true);

        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            redirect: "if_required",
        });

        if (error) {
            if (error) {
                setMessage(error.message);
                toast.error(error.message);
            } else {
                setMessage('Ocorreu um erro inesperado.');
            }
        } else if (paymentIntent && paymentIntent.status === "succeeded") {
            try {

                const products = cartProducts.map((product) => {
                    return { id: product.id, quantity: product.quantity, price: product.price };
                });
                const { status } = await api.post('/orders', { products }, {
                    validateStatus: () => true,
                },
                );

                if (status === 200 || status === 201) {
                    setTimeout(() => {
                        navigate(`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`);
                    }, 3000);
                    clearCart();
                    toast.success('Pedido realizado com Sucesso!');
                } else if (status === 409) {
                    toast.error('Falha ao realizar o seu pedido');
                } else {
                    throw new Error();
                }
            } catch {
                toast.error('Falha no sistema! Tente novamente');
            }

        } else {
            navigate(`/complete?payment_intent_client_secret=${paymentIntent.client_secret}`);
        }

        setIsLoading(false);
    }; // <-- Fim do handleSubmit!

    const paymentElementOptions = {
        layout: "tabs"
    };

    // O RETURN DO COMPONENTE FICA AQUI FORA:
    return (
        <div className="container">
            <form className='containerBord' id="payment-form" onSubmit={handleSubmit}>
                <PaymentElement id="payment-element" options={paymentElementOptions} />
                <button disabled={isLoading || !stripe || !elements} id="submit" className="button">
                    <span id="button-text">
                        {isLoading ? <div className="spinner" id="spinner"></div> : "Pay now"}
                    </span>
                </button>
                {message && <div id="payment-message">{message}</div>}
            </form>
        </div>
    );
}