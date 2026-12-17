import styled from 'styled-components';

export const Container = styled.div`
  width: 100vw;
  height: 50px;
  background: #5c2669;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-inline-end: 10px;

  p {
    font-size: 14px;
    font-weight: lighter;
    color: ${(props) => props.theme.white};
  }
`;
