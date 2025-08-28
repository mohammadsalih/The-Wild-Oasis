import styled from "styled-components";

import Logo from "./Logo";
import MainNav from "./MainNav";

function SideBar() {
  return (
    <StyledSideBar>
      <Logo />

      <MainNav />
    </StyledSideBar>
  );
}

export default SideBar;

const StyledSideBar = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 3.2rem;

  padding: 3.2rem 2.4rem;

  border-right: 1px solid var(--color-grey-100);

  background-color: var(--color-grey-0);

  grid-row: 1 / -1;
`;
