import styled from 'styled-components'
import { FlexColumn } from './styles/styled'

const Title = styled.h1`
  max-width: 610px;
  text-align: center;
  font-size: 44px;
  color: #232425;
  font-weight: 600;
  margin-bottom: 40px;

  span {
    color: #1FB841;
  }
`

const TableContainer = styled.div`
  width: 100%;
  max-width: 800px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  margin-bottom: 30px;
`

const TableHeader = styled.div`
  display: flex;
  background-color: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
  padding: 20px 0;
`

const HeaderLeft = styled.div`
  flex: 1;
  padding-left: 20px;
  font-size: 18px;
  font-weight: 600;
  color: #1FB841;
`

const HeaderCenter = styled.div`
  width: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
`

const HeaderRight = styled.div`
  width: 150px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: #666;
  padding-right: 20px;
`

const LogoContainer = styled.div`
  width: 60px;
  height: 60px;
  background-color: #1FB841;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 24px;
`

const TableRow = styled.div`
  display: flex;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #e9ecef;
  
  &:last-child {
    border-bottom: none;
  }
`

const ServiceName = styled.div`
  flex: 1;
  padding-left: 20px;
  font-size: 16px;
  color: #333;
`

const InclusoBadge = styled.div`
  width: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
`

const Badge = styled.span`
  background-color: #1FB841;
  color: white;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
`

const Price = styled.div`
  width: 150px;
  text-align: center;
  font-size: 16px;
  color: #666;
  padding-right: 20px;
`

const SavingsInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 30px;
`

const SavingsText = styled.div`
  font-size: 24px;
  color: #1FB841;
  font-weight: 600;
  
  span {
    font-weight: 800;
  }
`

const Button = styled.button`
  color: #fff;
  background-color: #4285f4;
  font-size: 18px;
  font-weight: 600;
  border: none;
  border-radius: 25px;
  padding: 12px 40px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: #3367d6;
  }
`

function App() {
  const services = [
    { name: 'Certificado Digital', price: 'R$ 200/ano' },
    { name: 'Abertura de empresa, 100% digital', price: 'R$ 700/ano' },
    { name: 'Contabilidade Consultiva', price: 'R$ 5.880,00/mês' },
    { name: 'Conta PJ gratuita, digital e integrada à sua contabilidade', price: 'R$ 756,00/ano' },
    { name: 'Atendimento personalizado por telefone e WhatsApp a partir do plano de entrada', price: 'R$1.920/ano' }
  ]

  return (
    <>
      <FlexColumn>
        <Title>
          Por que a <span>Contabilidade.com</span><br />
          é a melhor opção {"{"}cidade{"}"}?
        </Title>

        <TableContainer>
          <TableHeader>
            <HeaderLeft>Benefícios inclusos no seu pacote</HeaderLeft>
            <HeaderCenter>
              <LogoContainer>
                C
              </LogoContainer>
            </HeaderCenter>
            <HeaderRight>
              Média de<br />
              Mercado
            </HeaderRight>
          </TableHeader>

          {services.map((service, index) => (
            <TableRow key={index}>
              <ServiceName>{service.name}</ServiceName>
              <InclusoBadge>
                <Badge>incluso</Badge>
              </InclusoBadge>
              <Price>{service.price}</Price>
            </TableRow>
          ))}
        </TableContainer>

        <SavingsInfo>
          <img src='../src/assets/cifrao.png' width={60} />
          <SavingsText>
            Uma economia média de <span>R$ 9.456/ano</span>
          </SavingsText>
        </SavingsInfo>

        <Button>Abrir empresa grátis</Button>
      </FlexColumn>
    </>
  )
}

export default App