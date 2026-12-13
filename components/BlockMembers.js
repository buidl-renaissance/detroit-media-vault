import styled from "styled-components";

/**
 * Russell Industrial Center members with published sites.
 * The renaissance-registry seed tags only Zenith Studio Wellness as
 * russell-industrial-center. These are the three published Russell sites.
 */
const MEMBERS = [
  {
    id: "zenith-studio-wellness",
    name: "Zenith Studio Wellness",
    href: "https://zenith-studio-wellness.vercel.app/",
  },
  {
    id: "detroit-media-vault",
    name: "Detroit Media Vault",
    href: "https://detroit-media-vault.vercel.app/",
  },
  {
    id: "easy-day-boxing-gym",
    name: "Easy Day Boxing Gym",
    href: "https://easy-day-boxing-gym.vercel.app/",
  },
];

const Block = styled.section`
  width: 100%;
  padding-bottom: 28px;
  margin-bottom: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
`;

const Title = styled.h2`
  margin: 0;
  font-family: var(--font-serif), Georgia, serif;
  font-weight: 500;
  font-size: clamp(1.55rem, 3vw, 2.05rem);
  letter-spacing: -0.03em;
  color: #f4efe8;
`;

const Kicker = styled.span`
  display: block;
  margin-top: 10px;
  color: #d89c90;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-size: 0.72rem;
  font-weight: 650;
`;

const Row = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 22px 28px;
  margin-top: 18px;
`;

const Tile = styled.a`
  && {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 104px;
    text-decoration: none;
    color: #f4efe8;
  }

  &:hover span:first-of-type {
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid #fc7854;
    outline-offset: 4px;
    border-radius: 16px;
  }
`;

const Icon = styled.span`
  display: block;
  width: 66px;
  height: 66px;
  margin-bottom: 6px;
  border-radius: 14px;
  border: 1px solid #8b5cf6;
  overflow: hidden;
  transition: transform 0.15s ease;

  img {
    display: block;
    width: 66px;
    height: 66px;
    object-fit: cover;
  }
`;

const Name = styled.span`
  font-size: 12px;
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
  color: #f4efe8;
`;

export default function BlockMembers({ current }) {
  const members = MEMBERS.filter((member) => member.id !== current);

  return (
    <Block>
      <Title>Russell Industrial Center</Title>
      <Kicker>Block Members</Kicker>
      <Row aria-label="Block Members">
        {members.map((member) => (
          <Tile key={member.id} href={member.href}>
            <Icon aria-hidden="true">
              <img src={`/block-members/${member.id}.jpg`} alt="" />
            </Icon>
            <Name>{member.name}</Name>
          </Tile>
        ))}
      </Row>
    </Block>
  );
}
