import styled from "styled-components";
import ReactSelect from "react-select"
import { Button } from "../../../components";

export const Container = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;

`;

export const Form = styled.form`
        border-radius:20px; 
        background: ${((props) => props.theme.black)};
        width: 100%;
        padding: 32px;
        max-width: 350px;
        display:flex;
        flex-direction: column; 
        gap: 12px;
`;

export const InputGroup = styled.div`
        display: flex;
        flex-direction: column;
        gap: 4px;

`;

export const Label = styled.label`
        color: ${((props) => props.theme.white)};
        font-size: 14px;
`;

export const Input = styled.input`
    width: 100%;
    height: 48px;
    border-radius: 5px;
    border: none;
    padding: 0 12px;
    
    `;

export const LabelUpload = styled.label`
    cursor: pointer;
    border: 1px dashed  ${((props) => props.theme.white)};
    border-radius: 5px;
    padding: 10px;
    display: flex;
    color: ${((props) => props.theme.white)};
    margin: 20px 0;
    > svg {
        width: 20px;
        height: 20px;
        fill: ${((props) => props.theme.white)};
        margin-right: 4px;
    }

    input {
        display: none;
    }
        

`;

export const Select = styled(ReactSelect)`

`;


export const SubmitButton = styled(Button)`
    margin-top: 20px;


`;

export const ErrorMessage = styled.span`
    color:${((props) => props.theme.darkRed)} ;
    font-size: 14px;
    line-height: 80%;
    font-weight: 600;


`;
