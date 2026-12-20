    import styled from "styled-components";

export const Container = styled.div`

display: flex;
flex-direction: column;
align-items: center;
padding: 40px;
background-color: green;
min-height: 100vh;
`

export const Title = styled.h1`

font-size: 36px;
margin-bottom: 40px;
border-radius: 50px;
border: solid 1px ;
width: 700px;
display: flex;
flex-direction: column;
align-items: center;
background-color:greenyellow;

`
export const Form = styled.form`
    display: flex;
    flex-direction: column;
    font-size:24px;
    align-items: center;
    gap:20px;
    background-color: greenyellow;
    width: 700px;
    padding: 20px;
    border-radius: 50px;
    border: solid 1px;
`
export const CardInput = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-items: center;
`

export const InputLabel = styled.div`
    font-weight: 600;
    span {
        color:red;
    }
`

export const Input = styled.input`
    width: 300px;
    height: 25px;
    display: flex;
    border-radius: 20px;
    border: none;

    
`

export const Buttons = styled.div`
    display: flex;
    
`

export const Button = styled.button`
    width: 100px;
    align-items: center;
    border: 1px solid;
    border-radius: 10px;
    height: 30px;
    font-size: 16px;
    margin: 30px 20px;
    background-color: greenyellow;
    cursor: pointer;
`

export const ResetButton = styled.button`
    width: 100px;
    align-items: center;
    border: 1px solid;
    border-radius: 10px;
    height: 30px;
    font-size: 16px;
    margin: 30px 0;
    background-color: greenyellow;
    cursor: pointer;
`

export const Result = styled.div`
    display: flex;
    flex-direction: column;
    font-size:20px;
    align-items: center;
    gap:20px;
    background-color: greenyellow;
    width: 700px;
    padding: 20px;
    border-radius: 50px;
    border: solid 1px;
`
