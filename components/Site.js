"use client";

import styled, { createGlobalStyle } from "styled-components";
import BlockMembers from "./BlockMembers";

const FACEBOOK =
  "https://www.facebook.com/p/Detroit-Media-Vault-61590740638650/";
const MAPS =
  "https://www.google.com/maps/search/?api=1&query=1600+Clay+Street+%23113+Detroit+MI+48211";
const PHONE = "+15863814112";

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    background: #070707;
    color: #f4efe8;
    font-family: var(--font-sans), "Segoe UI", sans-serif;
  }
  a { color: inherit; }
  img { max-width: 100%; display: block; }
  :focus-visible {
    outline: 2px solid #fc7854;
    outline-offset: 3px;
  }
`;

const Page = styled.div`
  min-height: 100vh;
`;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 14px 28px;
  background: rgba(7, 7, 7, 0.92);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);

  @media (max-width: 720px) {
    padding: 12px 16px;
    flex-wrap: wrap;
  }
`;

const Brand = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
`;

const Logo = styled.img`
  width: 74px;
  height: 74px;
  object-fit: cover;
`;

const BrandText = styled.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const BrandName = styled.span`
  font-family: var(--font-serif), Georgia, serif;
  font-size: 1.15rem;
  letter-spacing: -0.02em;
`;

const BrandMeta = styled.span`
  color: #6cb4a8;
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 22px;
  font-size: 0.95rem;

  a {
    text-decoration: none;
  }

  a:hover {
    color: #fc7854;
  }

  @media (max-width: 720px) {
    width: 100%;
    justify-content: space-between;
    gap: 12px;
  }
`;

const PhoneLink = styled.a`
  color: #070707 !important;
  background: #fc7854;
  text-decoration: none;
  border-radius: 999px;
  padding: 8px 14px;
  font-weight: 650;

  &:hover {
    background: #ff8d6c;
    color: #070707 !important;
  }
`;

const Hero = styled.section`
  background: #000;
`;

const Cover = styled.img`
  width: 100%;
  max-height: 78vh;
  object-fit: contain;
  background: #111;
`;

const Wrap = styled.main`
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto;
  padding-bottom: 72px;

  @media (max-width: 720px) {
    width: min(1120px, calc(100% - 28px));
  }
`;

const About = styled.section`
  display: grid;
  grid-template-columns: 1.4fr 0.8fr;
  gap: 48px;
  padding: 72px 0 24px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    gap: 28px;
    padding-top: 48px;
  }
`;

const Kicker = styled.p`
  margin: 0 0 14px;
  color: #d89c90;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-size: 0.78rem;
`;

const AboutCopy = styled.p`
  margin: 0;
  font-family: var(--font-serif), Georgia, serif;
  font-size: clamp(1.7rem, 3vw, 2.35rem);
  font-weight: 450;
  line-height: 1.25;
  letter-spacing: -0.02em;
`;

const FactList = styled.ul`
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Fact = styled.li`
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  padding-top: 14px;

  strong {
    display: block;
    font-family: var(--font-serif), Georgia, serif;
    font-size: 1.35rem;
    font-weight: 550;
    color: #6cb4a8;
  }

  span {
    display: block;
    margin-top: 4px;
    color: #d9d0c6;
    line-height: 1.45;
  }
`;

const Shelf = styled.section`
  padding: 28px 0 10px;
`;

const SectionTitle = styled.h2`
  margin: 0 0 8px;
  font-family: var(--font-serif), Georgia, serif;
  font-weight: 500;
  font-size: clamp(2rem, 4vw, 3rem);
  letter-spacing: -0.03em;
`;

const Lede = styled.p`
  margin: 0 0 28px;
  max-width: 68ch;
  color: #d9d0c6;
  font-size: 1.05rem;
  line-height: 1.6;
`;

const ShopPhoto = styled.figure`
  margin: 0;
`;

const ShopImg = styled.img`
  width: 100%;
  height: auto;
  border-radius: 6px;
`;

const Caption = styled.figcaption`
  margin-top: 10px;
  color: #b7aea4;
  font-size: 0.92rem;
  line-height: 1.45;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.3fr 1fr 1fr;
  gap: 14px;
  margin-top: 14px;

  @media (max-width: 800px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const Tile = styled.figure`
  margin: 0;
  background: #111;
  border-radius: 6px;
  overflow: hidden;

  img {
    width: 100%;
    height: 240px;
    object-fit: cover;
  }

  figcaption {
    padding: 10px 12px 12px;
    color: #b7aea4;
    font-size: 0.85rem;
    line-height: 1.4;
  }
`;

const Visit = styled.section`
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 28px;
  margin-top: 64px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: #111;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 28px;

  a {
    color: #6cb4a8;
  }
`;

const Address = styled.address`
  font-style: normal;
  font-family: var(--font-serif), Georgia, serif;
  font-size: 1.7rem;
  line-height: 1.3;
  margin: 0 0 16px;
`;

const Detail = styled.p`
  margin: 0 0 10px;
  color: #d9d0c6;
  line-height: 1.5;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 22px;
`;

const Action = styled.a`
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  border-radius: 999px;
  padding: 10px 16px;
  background: ${(p) => (p.$solid ? "#6cb4a8" : "transparent")};
  color: ${(p) => (p.$solid ? "#07211e" : "#f4efe8")};
  border: 1px solid ${(p) => (p.$solid ? "#6cb4a8" : "rgba(255,255,255,0.2)")};
  font-weight: 650;

  &:hover {
    filter: brightness(1.08);
  }
`;

const HoursList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const HoursItem = styled.li`
  time {
    display: block;
    color: #fc7854;
    font-size: 0.82rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 4px;
  }

  p {
    margin: 0;
    line-height: 1.5;
    color: #f4efe8;
  }
`;

const Posts = styled.section`
  margin-top: 72px;
`;

const PostList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Post = styled.article`
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  padding-top: 18px;
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 22px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 8px;
  }
`;

const PostDate = styled.time`
  color: #d89c90;
  font-size: 0.95rem;
`;

const PostBody = styled.p`
  margin: 0;
  white-space: pre-wrap;
  line-height: 1.55;
  color: #f4efe8;
`;

const Footer = styled.footer`
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding: 36px 28px 28px;
  color: #b7aea4;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FooterBar = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;

  a {
    color: #6cb4a8;
  }
`;

const posts = [
  {
    date: "November 12, 2026",
    iso: "2026-11-12",
    text: "After a lengthy hiatus, we'll be reopening this Saturday (11/14), with extended hours (11am-5pm).\n\n*THOUSANDS* of new DVDs, CDs, and tapes for just $1!\n\n1600 Clay Street #113\nDetroit, MI 48211\n(Next door to Detroit Urban Artifacts in the historic Russell Industrial Center)",
  },
  {
    date: "July 22, 2026",
    iso: "2026-07-22",
    text: "Please take note of our updated hours. Thank you!",
  },
  {
    date: "July 3, 2026",
    iso: "2026-07-03",
    text: "We will be closed tomorrow (Independence Day). Enjoy the holiday!",
  },
  {
    date: "June 19, 2026",
    iso: "2026-06-19",
    text: "Putting lots of DVDs on the shelves this evening, including plenty of horror! We'll be open 10am-6pm tomorrow. As always, DVDs are just $1!\n\nIf you haven't checked us out yet, you should! Detroit Media Vault is located in the Russell Industrial Center, 1600 Clay Street, Detroit, MI 48211. Next door to Detroit Urban Artifacts!",
  },
  {
    date: "June 17, 2026",
    iso: "2026-06-17",
    text: "Shop tens of thousands of books, DVDs, CDs, tapes, and other physical media items for just $1 or less at Detroit Media Vault! Our inventory is updated by the thousands throughout the week!\n\nDetroit Media Vault is located in the historic Russell Industrial Center, 1600 Clay Street, Detroit, MI 48211 (#113 in building 1, next to Detroit Urban Artifacts).",
  },
];

export default function Site() {
  return (
    <Page>
      <GlobalStyle />
      <Header>
        <Brand href="#top">
          <Logo src="/images/profile.jpg" alt="Detroit Media Vault logo" />
          <BrandText>
            <BrandName>Detroit Media Vault</BrandName>
            <BrandMeta>Bookstore · Detroit</BrandMeta>
          </BrandText>
        </Brand>
        <Nav>
          <a href="#visit">Visit</a>
          <a href="#posts">Posts</a>
          <a href={FACEBOOK}>Facebook</a>
          <PhoneLink href={`tel:${PHONE}`}>(586) 381-4112</PhoneLink>
        </Nav>
      </Header>

      <Hero id="top">
        <Cover
          src="/images/cover.jpg"
          alt="Detroit Media Vault cover image: bookshelves behind the logo, with the words $1 books, CDs, DVDs, vinyl, and VHS"
        />
      </Hero>

      <Wrap>
        <About>
          <div>
            <Kicker>About</Kicker>
            <AboutCopy>
              Located in Detroit&apos;s historic Russell Industrial Center,
              Detroit Media Vault is a book and physical media store with a
              continually refreshed stock of over 25,000 items. By offering
              books for $1 or less, we make reading affordable for everybody!
            </AboutCopy>
          </div>
          <FactList>
            <Fact>
              <strong>$1 or less</strong>
              <span>
                Books. A June 17, 2026 post prices DVDs, CDs, tapes, and other
                physical media the same way.
              </span>
            </Fact>
            <Fact>
              <strong>25,000+</strong>
              <span>Items in a stock the page describes as continually refreshed.</span>
            </Fact>
            <Fact>
              <strong>Russell Industrial Center</strong>
              <span>1600 Clay Street #113, building 1, next to Detroit Urban Artifacts.</span>
            </Fact>
          </FactList>
        </About>

        <Shelf>
          <SectionTitle>On the shelves</SectionTitle>
          <Lede>
            The page&apos;s cover names CDs, DVDs, vinyl, and VHS alongside $1
            books. A June 17, 2026 post says the shop carries tens of thousands
            of books, DVDs, CDs, tapes, and other physical media for $1 or less,
            with inventory updated by the thousands through the week.
          </Lede>
          <ShopPhoto>
            <ShopImg
              src="/images/shop.jpg"
              alt="Shoppers looking through bookshelves and wooden bins of tapes inside Detroit Media Vault"
            />
            <Caption>Still from the June 17, 2026 post.</Caption>
          </ShopPhoto>
          <Grid>
            <Tile>
              <img
                src="/images/dvds.jpg"
                alt="Horror DVDs, including Scream titles, stacked on a table of discs"
              />
              <figcaption>June 19, 2026. DVDs were $1, including horror.</figcaption>
            </Tile>
            <Tile>
              <img
                src="/images/bins.jpg"
                alt="Media bins and bookshelves filling the Detroit Media Vault shop"
              />
              <figcaption>November 12, 2026 reopening photos.</figcaption>
            </Tile>
            <Tile>
              <img
                src="/images/cds-1.jpg"
                alt="Compact discs on a shelf, including Beatles and AC/DC titles"
              />
              <figcaption>CDs from the reopening photos.</figcaption>
            </Tile>
            <Tile>
              <img
                src="/images/cds-2.jpg"
                alt="Taylor Swift compact discs on a shelf at Detroit Media Vault"
              />
              <figcaption>November 12, 2026.</figcaption>
            </Tile>
            <Tile>
              <img
                src="/images/cds-3.jpg"
                alt="A grid of compact discs on a shelf at Detroit Media Vault"
              />
              <figcaption>November 12, 2026.</figcaption>
            </Tile>
          </Grid>
        </Shelf>

        <Visit id="visit">
          <Card>
            <Kicker>Visit</Kicker>
            <Address>
              1600 Clay Street #113
              <br />
              Detroit, MI 48211
            </Address>
            <Detail>Russell Industrial Center, building 1.</Detail>
            <Detail>Next door to Detroit Urban Artifacts.</Detail>
            <Detail>
              Phone{" "}
              <a href={`tel:${PHONE}`}>(586) 381-4112</a>
            </Detail>
            <Actions>
              <Action href={MAPS} $solid>
                Map
              </Action>
              <Action href={FACEBOOK}>Facebook page</Action>
            </Actions>
          </Card>
          <Card>
            <Kicker>Hours</Kicker>
            <Lede>
              No weekly schedule is posted in the About text. On July 22, 2026
              the page said hours were updated and did not list them. These
              are the hours named in other posts.
            </Lede>
            <HoursList>
              <HoursItem>
                <time dateTime="2026-11-14">Saturday, November 14, 2026</time>
                <p>Reopening day, posted November 12: extended hours, 11am–5pm.</p>
              </HoursItem>
              <HoursItem>
                <time dateTime="2026-07-04">July 4, 2026</time>
                <p>Closed for Independence Day, posted July 3.</p>
              </HoursItem>
              <HoursItem>
                <time dateTime="2026-06-20">June 20, 2026</time>
                <p>Open 10am–6pm, posted the evening of June 19.</p>
              </HoursItem>
            </HoursList>
          </Card>
        </Visit>

        <Posts id="posts">
          <SectionTitle>From the page</SectionTitle>
          <Lede>Recent posts from the Facebook page, newest first.</Lede>
          <PostList>
            {posts.map((post) => (
              <Post key={post.iso}>
                <PostDate dateTime={post.iso}>{post.date}</PostDate>
                <PostBody>{post.text}</PostBody>
              </Post>
            ))}
          </PostList>
        </Posts>
      </Wrap>

      <Footer>
        <BlockMembers current="detroit-media-vault" />
        <FooterBar>
          <span>Detroit Media Vault · Bookstore · Detroit, Michigan</span>
          <a href={FACEBOOK}>Public Facebook page</a>
        </FooterBar>
      </Footer>
    </Page>
  );
}
