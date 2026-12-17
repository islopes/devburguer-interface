import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  padding: 20px;
  border-radius: 20px;
  background-color: ${(props) => props.theme.white};
  cursor: grab;
  box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
  position: relative;
  width: 100%;

  div {
    width: 100%;
    height: 90px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 5px;
  }

  p {
    font-size: 18px;
    color: #ff8c05;
    line-height: 50px;
    font-weight: 700;
    margin-top: 40px;
  }

  strong {
    font-size: 20px;
    color: #363636;
    line-height: 20px;
    font-weight: 800;
  }
`;

export const CardImage = styled.img`
  height: 100px;
  position: absolute;
  top: -50px;
`;
