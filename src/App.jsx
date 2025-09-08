import styled from "styled-components";
import { Sidebar } from "./layout/Sidebar";
// import { Header } from "./layout/Header";
// import { Main } from "./layout/Main";

const App = () => {
  return (
    <Wrapper>
      {/* <Header />
      <Main /> */}
      <Sidebar />
    </Wrapper>
  );
};

export default App;
const Wrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 11px;
`;
