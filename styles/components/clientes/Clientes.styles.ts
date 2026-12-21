import styled from "styled-components";
import Link from "next/link";
export const Perfil = styled(Link)`
  flex: 1;
  min-width: 0;
  gap: var(--md);
  text-decoration: none;
  > span {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: var(--superficieSuave);
    font-weight: 650;
    font-size: var(--apoio);
    flex-shrink: 0;
  }
  > small {
    text-align: right;
  }
  @media (max-width: 520px) {
    gap: var(--sm);
    > small {
      max-width: 94px;
    }
  }
`;
