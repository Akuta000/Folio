
import React from 'react';
import { Page, ImagePlaceholder, SectionTitle, Epistolary, ContentPlaceholder, Quote, PiecePlaceholder, StarDivider } from './UI';
import { CosmosIcon, StarIcon, SunIcon, ClockIcon, PlaceIcon, LightningIcon, RippleIcon, FallingStarIcon, SkyMapIcon, HandshakeIcon } from './Icons';
import type { Spread, SpreadId } from '../types';

export const CoverSpread: React.FC = () => (
  <>
    <Page pageSide="left">
      <ImagePlaceholder size="full" icon={<CosmosIcon />}>
        <div>COVER ART</div>
        <div className="text-sm mt-2.5">Full-bleed cosmic imagery</div>
      </ImagePlaceholder>
    </Page>
    <Page pageSide="right" pageNumber="i">
      <div className="flex flex-col justify-center h-full text-center">
        <h1 className="text-5xl mb-5 tracking-[6px]">CELESTORIES</h1>
        <div className="text-2xl italic text-gray-400 mb-10">KALAWAKAN</div>
        <div className="text-base text-gray-500">A Literary Folio of Cosmic Witnesses</div>
      </div>
    </Page>
  </>
);

export const ForewordSpread: React.FC = () => (
  <>
    <Page pageSide="left" pageNumber="1">
      <div className="text-justify text-base">
        <h3 className="text-center mb-8 text-2xl">EDITORIAL FOREWORD</h3>
        <Quote>"The stars have watched and watched<br />and so they shall speak"</Quote>
        <ContentPlaceholder>[Introduction text about the folio's central conceit: celestial bodies as eternal witnesses to human existence...]</ContentPlaceholder>
        <ContentPlaceholder>[Meta-narrative introduction: Among billions of stories, one star tells of a woman who looked back...]</ContentPlaceholder>
      </div>
    </Page>
    <Page pageSide="right" pageNumber="2">
      <ImagePlaceholder size="full" icon={<StarIcon />}>
        <div>OPENING VISUAL</div>
        <div className="text-sm mt-2.5">Night sky / Cosmos photography</div>
      </ImagePlaceholder>
    </Page>
  </>
);

interface TableOfContentsSpreadProps {
  spreads: Spread[];
  onNavClick: (id: SpreadId) => void;
}

const pageNumbers: Record<string, string> = {
  section1: '3',
  section2: '15',
  section3: '27',
  section4: '39',
  section5: '51',
  constellation: '63',
};

export const TableOfContentsSpread: React.FC<TableOfContentsSpreadProps> = ({ spreads, onNavClick }) => {
  const contentSpreads = spreads.filter(s =>
    s.id.startsWith('section') || s.id === 'constellation'
  );

  return (
    <>
      <Page pageSide="left" pageNumber="iii">
        <h3 className="text-center mb-10 text-3xl tracking-widest">TABLE OF CONTENTS</h3>
        <ul className="space-y-4 text-lg max-w-md mx-auto">
          {contentSpreads.map(spread => (
            <li
              key={spread.id}
              onClick={() => onNavClick(spread.id)}
              className="group flex justify-between items-baseline cursor-pointer border-b border-dotted border-white/20 pb-2 transition-colors duration-300 hover:border-white/50 hover:text-white"
            >
              <span className="group-hover:translate-x-2 transition-transform duration-300">{spread.title}</span>
              <span className="font-mono text-gray-400">{pageNumbers[spread.id] || ''}</span>
            </li>
          ))}
        </ul>
      </Page>
      <Page pageSide="right" pageNumber="iv">
        <div className="flex items-center justify-center h-full">
            <div className="text-center italic text-gray-400 text-xl">
                "Every star a story,<br />every story a world."
            </div>
        </div>
      </Page>
    </>
  );
};

const section1Pieces = [
  { title: "The Constellation's First Witness", description: "Two children, two fates, watched from above." },
  { title: "Venus Rising", description: "A girl's first awareness of a world not made for her." },
  { title: "The Moon's Inheritance", description: "Generations trapped in cycles of debt and labor." },
  { title: "New Star, Old World", description: "A newly formed star's shocking first view of Earth's human systems." },
  { title: "First Breath, First Burden", description: "A planet observing how newborns inherit a climate crisis." },
  { title: "The Woman's Beginning", description: "The star observes what shaped the woman into an activist." },
];

export const Section1Spread: React.FC = () => (
  <>
    <Page pageSide="left" pageNumber="3">
      <SectionTitle title="SECTION I" tagline="Even Before the Light of Dawn" subtitle="First Light, First Sight" />
      <ImagePlaceholder size="half" icon={<SunIcon />}>
        <div>SECTION OPENER IMAGE</div>
        <div className="text-sm mt-2.5">Dawn / First light imagery</div>
      </ImagePlaceholder>
      <div className="mt-4">
        {section1Pieces.map(piece => <PiecePlaceholder key={piece.title} {...piece} />)}
      </div>
    </Page>
    <Page pageSide="right" pageNumber="4">
      <Epistolary title="EPISTOLARY" subtitle="Letter from the Star to the Woman (Unsent, Unspoken)">
        <p className="text-justify">"I do not know when I first saw you. Perhaps it was always. From my place in the heavens, I watch countless lives flicker and fade—brief, brilliant, and unbearably beautiful. But you... you looked back. In a world that so rarely looks up, that so rarely pauses in its cruelty, you saw me. You came to this hillside with pamphlets in your pockets and fire in your eyes, seeking something beyond the struggle. What made you an activist, I wonder? What injustice first opened your eyes? You were born into a world that demands silence—and you chose to speak."</p>
      </Epistolary>
       <ContentPlaceholder className="text-center mt-6">
        [Poetry and prose exploring these themes follow...]
      </ContentPlaceholder>
    </Page>
  </>
);

const section2Pieces = [
    { title: "Constellation of the Commute", description: "Tracking the 3-hour daily journey of unseen workers." },
    { title: "The Moon's Domestic Witness", description: "Observing the night work of women—care, cleaning, unpaid labor." },
    { title: "Jupiter's Refugees", description: "How people create normalcy and routine in displacement." },
    { title: "The Hidden Orbit", description: "The story of invisible workers whose labor keeps society running." },
    { title: "The Woman's Vigil", description: "Stargazing as meditation, grounding, and a reminder of perspective." },
];

export const Section2Spread: React.FC = () => (
  <>
    <Page pageSide="left" pageNumber="15">
      <SectionTitle title="SECTION II" tagline="Mundane Orbital" subtitle="The Beauty of Circling" />
      <div className="grid grid-cols-2 gap-4 my-5">
        <ImagePlaceholder size="half" icon={<ClockIcon />}><div>DAILY RHYTHM</div></ImagePlaceholder>
        <ImagePlaceholder size="half" icon={<PlaceIcon />}><div>LABOR / PLACE</div></ImagePlaceholder>
      </div>
       <div className="mt-4">
        {section2Pieces.map(piece => <PiecePlaceholder key={piece.title} {...piece} />)}
      </div>
    </Page>
    <Page pageSide="right" pageNumber="16">
      <Epistolary title="EPISTOLARY" subtitle="Letter from the Star to the Woman (Unsent, Unspoken)">
        <p className="text-justify">"Every night you return to the same spot—9:47, like clockwork. I have learned your rhythms: the exhaustion in your shoulders from carrying the weight of resistance, the way you check your phone for news of arrested comrades, the worn jacket covered in pins and patches. I see what the world dismisses—the labor of trying to change it. You organize, you march, you speak truth to power, and then you come here, to me, as if drawing strength from something older than empires. The world calls this ordinary persistence. I call it extraordinary courage."</p>
      </Epistolary>
       <ContentPlaceholder className="text-center mt-6">
        [Poetry and prose exploring these themes follow...]
      </ContentPlaceholder>
    </Page>
  </>
);

const section3Pieces = [
    { title: "Mars and the Revolution", description: "When a peaceful protest turns violent under state force." },
    { title: "The Constellation's Disappeared", description: "Each star a lost life under an authoritarian regime." },
    { title: "Mercury's Message", description: "The moment news of injustice spreads and ignites a movement." },
    { title: "The Woman's Collision", description: "When personal trauma becomes inseparable from the collective struggle." },
];

export const Section3Spread: React.FC = () => (
  <>
    <Page pageSide="left" pageNumber="27">
      <SectionTitle title="SECTION III" tagline="Collisions" subtitle="When Orbits Intersect" />
      <ImagePlaceholder size="full" icon={<LightningIcon />}>
        <div>COLLISION / CRISIS IMAGERY</div>
        <div className="text-sm mt-2.5">Protest / Rupture / Lightning</div>
      </ImagePlaceholder>
       <div className="mt-4">
        {section3Pieces.map(piece => <PiecePlaceholder key={piece.title} {...piece} />)}
      </div>
    </Page>
    <Page pageSide="right" pageNumber="28">
      <Epistolary title="EPISTOLARY" subtitle="Letter from the Star to the Woman (Unsent, Unspoken)">
        <p className="text-justify">"Something has changed. I see it in how you arrive now—running, breathless, sometimes with others who also look to the sky with desperate hope. Sometimes you scream at me as if I hold answers. Sometimes you weep. Your movement has reached a crisis point—I see the state's violence escalating, arrests multiplying, the danger closing in. But I also see your conviction hardening into something unbreakable. You come here to rage and to renew. I watch the most dangerous moment for any resistance: when those in power realize they're losing control. I cannot protect you. But I bear witness. I am here."</p>
      </Epistolary>
       <ContentPlaceholder className="text-center mt-6">
        [Poetry and prose exploring these themes follow...]
      </ContentPlaceholder>
    </Page>
  </>
);

const section4Pieces = [
    { title: "Pluto's Exclusion", description: "How people and communities are declared 'unimportant' and erased." },
    { title: "The Moon's Submerged Cities", description: "Remembering coastal communities now underwater due to rising seas." },
    { title: "Andromeda's Ghosts", description: "A distant galaxy observing Earth's sixth extinction event." },
    { title: "The Last Speaker", description: "A star watches as a language dies, taking entire worlds of knowledge." },
    { title: "The Woman's Absence", description: "The star grapples with the activist's disappearance and its meaning." },
];

export const Section4Spread: React.FC = () => (
  <>
    <Page pageSide="left" pageNumber="39">
      <SectionTitle title="SECTION IV" tagline="Nothing But a Far Memory" subtitle="The Ache of Distance" />
      <ImagePlaceholder size="full" icon={<RippleIcon />}>
        <div>ABSENCE / ERASURE IMAGERY</div>
        <div className="text-sm mt-2.5">Empty spaces / Fading / Distance</div>
      </ImagePlaceholder>
       <div className="mt-4">
        {section4Pieces.map(piece => <PiecePlaceholder key={piece.title} {...piece} />)}
      </div>
    </Page>
    <Page pageSide="right" pageNumber="40">
      <Epistolary title="EPISTOLARY" subtitle="Letter from the Star to the Woman (Unsent, Unspoken)">
        <p className="text-justify">"You haven't come in thirty-seven nights. I count them. I search for you in the crowds at protests, among the faces in news footage of mass arrests. Are you imprisoned? In hiding? Or have you simply burned out, as so many activists do—the fire that sustains also consumes. I know what I see from here—movements that fade, revolutionaries who disappear, causes that die with their champions. I am the keeper of forgotten resistances, of struggles erased by those who write history. Are you among the disappeared now? Or have you simply stopped believing the stars care?"</p>
      </Epistolary>
       <ContentPlaceholder className="text-center mt-6">
        [Poetry and prose exploring these themes follow...]
      </ContentPlaceholder>
    </Page>
  </>
);

const section5Pieces = [
    { title: "The Sun's Eventual Death", description: "A meditation on inevitable endings versus preventable ones." },
    { title: "The Meteor's Sacrifice", description: "A final, burning moment paralleling a life given for others." },
    { title: "Supernova", description: "A violent death that creates new elements—destruction birthing possibility." },
    { title: "The Woman's End and the Star's Fall", description: "A descent as protest and memorial, fury and love." },
];

export const Section5Spread: React.FC = () => (
  <>
    <Page pageSide="left" pageNumber="51">
      <SectionTitle title="SECTION V" tagline="Falling Stars" subtitle="The Final Descent" />
      <ImagePlaceholder size="full" icon={<FallingStarIcon />}>
        <div>FALLING / DESCENT IMAGERY</div>
        <div className="text-sm mt-2.5">Meteor / Comet / Impact</div>
      </ImagePlaceholder>
       <div className="mt-4">
        {section5Pieces.map(piece => <PiecePlaceholder key={piece.title} {...piece} />)}
      </div>
    </Page>
    <Page pageSide="right" pageNumber="52">
      <Epistolary title="EPISTOLARY" subtitle="Letter from the Star to the Woman (Sent—Finally, Fatally)">
        <p className="text-justify">"I have learned what happened. I have seen. You were not silenced by exhaustion or fear—you were murdered. Another activist's name added to the list of those killed for speaking truth, for demanding justice, for refusing to accept the world as it is. The state called it an accident. Your comrades know better. And I... I am burning out. I am falling. For millions of years I have watched humans kill those who try to save them. But this—you—I cannot bear to witness from a distance. If my light cannot inspire change, perhaps my fall will. If I cannot honor your life, I can at least rage at your death. Watch for me, warrior. I am coming down as you came down—fighting."</p>
      </Epistolary>
       <ContentPlaceholder className="text-center mt-6">
        [Poetry and prose exploring these themes follow...]
      </ContentPlaceholder>
    </Page>
  </>
);

export const ConstellationSpread: React.FC = () => (
  <>
    <Page pageSide="left" pageNumber="63">
      <SectionTitle title="CONSTELLATION OF VOICES" tagline="The Sky Remembers" subtitle="" />
      <ContentPlaceholder className="h-[300px] flex items-center justify-center text-center">
        [Multiple short testimonies from different celestial bodies<br />arranged in constellation pattern on page]
      </ContentPlaceholder>
    </Page>
    <Page pageSide="right" pageNumber="64">
      <div className="grid grid-cols-2 gap-4">
        <ImagePlaceholder size="half" icon={<></>}><div>PHOTO 1</div></ImagePlaceholder>
        <ImagePlaceholder size="half" icon={<></>}><div>PHOTO 2</div></ImagePlaceholder>
      </div>
      <div className="mt-4">
        <ImagePlaceholder size="half" icon={<SkyMapIcon />}><div>FULL SKY MAP / CONSTELLATION</div></ImagePlaceholder>
      </div>
    </Page>
  </>
);

export const AfterwordSpread: React.FC = () => (
  <>
    <Page pageSide="left" pageNumber="67">
      <div className="text-justify text-base">
        <h3 className="text-center mb-8 text-2xl">EDITORIAL AFTERWORD</h3>
        <ContentPlaceholder>[Reflection on bearing witness—what it means to observe suffering, whether distance absolves responsibility...]</ContentPlaceholder>
        <Quote>"In the end, we are all falling stars—<br />brief, burning, hoping someone will witness our light."</Quote>
        <ContentPlaceholder>[Call to action: Look up, but also look around. The stars watch us, but we must watch each other.]</ContentPlaceholder>
      </div>
    </Page>
    <Page pageSide="right" pageNumber="68">
      <ImagePlaceholder size="full" icon={<HandshakeIcon />}>
        <div>CLOSING IMAGE</div>
        <div className="text-sm mt-2.5">Dawn breaking / New beginning / Crater with wildflowers</div>
      </ImagePlaceholder>
    </Page>
  </>
);

export const LiteraryLayoutSpread: React.FC = () => (
  <>
    <Page pageSide="left" pageNumber="X">
      <div className="flex flex-col h-full">
        <StarDivider />
        <div className="flex-grow">
          <h2 className="text-center text-3xl text-white mb-8 tracking-wider">The Moon's Inheritance</h2>
          <p className="text-justify mb-4">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam nisl sit amet erat.</p>
          <p className="text-justify mb-4">Duis semper. Duis arcu massa, scelerisque vitae, consequat in, pretium a, enim. Pellentesque congue. Ut in risus volutpat libero pharetra tempor. Cras vestibulum bibendum augue. Praesent egestas leo in pede. Praesent blandit odio eu enim. Pellentesque sed dui ut augue blandit sodales. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Aliquam nibh.</p>
        </div>
        <StarDivider />
      </div>
    </Page>
    <Page pageSide="right" pageNumber="Y">
       <div className="flex flex-col h-full">
        <StarDivider />
        <div className="flex-grow">
           <p className="text-justify mb-4">Mauris ac mauris sed pede pellentesque fermentum. Maecenas adipiscing ante non diam. Sorbi in justo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nulla velita. In in velit quis lectus viverra aliquet. Aliquam erat volutpat. Duis ac turpis. Integer rutrum ante eu lacus. Vestibulum libero nisl, porta vel, scelerisque eget, malesuada at, neque.</p>
          <p className="text-justify mb-4">Vivamus eget nibh. Etiam cursus leo vel metus. Nulla facilisi. Aenean nec eros. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse sollicitudin velit sed leo. Ut pharetra augue nec augue. Nam elit agna, endrerit sit amet, tincidunt ac, viverra sed, nulla. Donec porta diam eu massa. Quisque diam lorem, interdum vitae, dapibus ac, scelerisque vitae, pede.</p>
        </div>
        <StarDivider />
      </div>
    </Page>
  </>
);

export const EpistolaryLayoutSpread: React.FC = () => (
  <>
    <Page pageSide="left" pageNumber="Z">
      <div className="bg-black/40 border border-white/20 p-8 h-full">
        <div className="font-mono text-sm text-gray-400 space-y-2 mb-6">
          <p><span className="text-white/60">DATE:</span> Stardate 8130.3</p>
          <p><span className="text-white/60">RECIPIENT:</span> The Woman on the Hillside</p>
          <p><span className="text-white/60">SENDER:</span> The Star, designation SG-1984b</p>
        </div>
        <div className="font-mono text-base leading-loose text-gray-300 italic text-justify">
          <p>"Something has changed. I see it in how you arrive now—running, breathless, sometimes with others who also look to the sky with desperate hope. Sometimes you scream at me as if I hold answers. Sometimes you weep. Your movement has reached a crisis point—I see the state's violence escalating, arrests multiplying, the danger closing in..."</p>
          <p className="mt-4">"...But I also see your conviction hardening into something unbreakable. You come here to rage and to renew. I watch the most dangerous moment for any resistance: when those in power realize they're losing control. I cannot protect you. But I bear witness. I am here."</p>
        </div>
      </div>
    </Page>
    <Page pageSide="right">
      <ImagePlaceholder size="full" icon={<StarIcon />}>
        <div>THE WITNESS</div>
        <div className="text-sm mt-2.5">A visual representation of the sender</div>
      </ImagePlaceholder>
    </Page>
  </>
);