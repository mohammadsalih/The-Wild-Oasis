import styled from "styled-components";

const Input = styled.input`
  margin: 1rem;
  padding: 1rem 2rem;

  border-radius: var(--border-radius-md);
  border: none;

  box-shadow: var(--shadow-sm);

  /* transition: transform 0.3s; */

  &:hover,
  &:focus {
    box-shadow: var(--shadow-md);
    transform: translate(0px, -5px);
  }
`;

export default Input;
