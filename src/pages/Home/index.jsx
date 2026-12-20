import { Container, Title, InputLabel, Input, Form, Button, CardInput, Result, Buttons, ResetButton } from "./styles"
import { useRef, useState } from "react"

function Home() {

  const inputDistancia = useRef()
  const inputConsumo = useRef()
  const inputCombustivel = useRef()
  const [values, setValues] = useState({ litrosNecessarios: '', custoTotal: '', custoKm: '' })

  function calcular() {

    const distancia = parseFloat(inputDistancia.current.value)
    const consumo = parseFloat(inputConsumo.current.value)
    const combustivel = parseFloat(inputCombustivel.current.value)

     if (!distancia || !consumo || !combustivel || isNaN(distancia) || isNaN(combustivel) || isNaN(consumo) || distancia <= 0 || combustivel <= 0 || consumo <= 0 ) {
    alert( "Por favor, preencha todos os campos com valores maiores que zero.")
  }

    const litrosNecessarios = (distancia / consumo).toFixed(2)

    const custoTotal = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(litrosNecessarios * combustivel)

    const custoKm = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(combustivel / consumo)

    setValues({ litrosNecessarios: litrosNecessarios, custoTotal: custoTotal, custoKm: custoKm })
  }

  function reset(){
    setValues({ litrosNecessarios: '', custoTotal: '', custoKm: '' })
  }


  return (

    <Container>

      <Title>Calculadora de Combustível de Viagem</Title>

      <Form>

        <CardInput>
          <InputLabel>
            Distância da viagem (km) <span>*</span>
          </InputLabel>
          <Input ref={inputDistancia} type="number" placeholder='Distância em km' />
        </CardInput>

        <CardInput>
          <InputLabel>
            Consumo do Veiculo (km por litro) <span>*</span>
          </InputLabel>
          <Input ref={inputConsumo} type="number" placeholder='Consumo do veiculo' />
        </CardInput>

        <CardInput>
          <InputLabel>
            Preço do litro (R$) <span>*</span>
          </InputLabel>
          <Input ref={inputCombustivel} type="number" placeholder='Preço do combustível' />
        </CardInput>

      </Form>

      <Buttons>
      <Button type='button' onClick={calcular} >Calcular</Button>
      <ResetButton type='button' onClick={reset}>Zerar</ResetButton>
      </Buttons>

      <Result>
        <p>Serão necessário {values.litrosNecessarios} litros de combustível para realizar a sua viagem!</p>
        <p>O custo total da sua viagem será de: {values.custoTotal}</p>
        <p>O custo por km da viagem será de: {values.custoKm}</p>
      </Result>

    </Container>
  )
}

export default Home
