
import { CartItems,CartResume} from '../../components';
import { Banner, Container, Content, Title } from './styles';
import Logo from '../../assets/logo.svg';

export function Cart() {
  return (
    <Container>
      <Banner>
        <img src={Logo} alt="logo dev" />
      </Banner>
      <Title>Checkout - Pedido </Title>
      <Content>
        <CartItems />
          <CartResume/> 
      </Content>
    </Container>
  );
}
