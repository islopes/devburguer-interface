import { Elements } from "@stripe/react-stripe-js";
import { useLocation } from "react-router-dom";
import stripePromise from "../../config/stripeConfig";
import { CheckoutForm } from "../../components";

export function Checkout() {
    // 🛡️ Lê o location e extrai o clientSecret de forma segura:
    const location = useLocation();
    const clientSecret = location.state?.clientSecret;
    console.log("Location State completo:", location.state);
    // Agora sim a checagem funciona sem travar a aplicação!
    if (!clientSecret) {
        return (
            <div style={{ padding: "20px", textAlign: "center" }}>
                <h2>Sessão expirada ou inválida</h2>
                <p>Erro, volte ao carrinho e tente novamente.</p>
            </div>
        );
    }

    return (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutForm />
        </Elements>
    );
}