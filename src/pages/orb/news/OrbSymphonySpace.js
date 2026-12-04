import React from 'react';
import OrbArticle, { A, H3, Hr, P, Subhead } from '../../../components/orb/OrbArticle';

// Press release: Symphony Space purchases an ORA-Astrosfera arm for its Prelude
// demonstration mission. Copy is taken verbatim from the issued release.

const OrbSymphonySpace = () => (
  <OrbArticle
    eyebrow="Press Release"
    title="Orbital Robotics to Supply Robotic Arm for Symphony Space’s Autonomous Space Station Demonstration"
    date="December 4, 2026"
    dateTime="2026-12-04"
    compactTitle
    wide
  >
    <Subhead>
      Orbital Robotics will unload, deploy, and recapture two payloads during Symphony Space&rsquo;s
      Prelude demonstration mission.
    </Subhead>

    <P>
      <strong className="text-orb-text">Seattle, Washington. December 4, 2026:</strong> Orbital
      Robotics, a Seattle-based developer of AI-powered autonomous robotic arms for in-orbit operations,
      today announced that Symphony Space has purchased a robotic arm from Orbital Robotics for its
      Prelude demonstration mission. Under the agreement, Orbital Robotics will deliver a flight grade
      robotic arm (ORA-Astrosfera) to Symphony Space, which will integrate the arm onto its spacecraft.
      The mission is booked to launch in Q2 2028.
    </P>

    <P>
      Symphony Space is building spacecraft that function as reconfigurable, autonomous orbital
      platforms. Their demonstration mission will show that a station can release satellites into orbit
      and later recapture them. That model gives satellite operators flight time and flight heritage in
      a more controlled environment, along with the option to recover their vehicle or have it deorbited
      at the end of the mission.
    </P>

    <P>
      Orbital Robotics&rsquo; robotic arm is central to that capability. During the demonstration, the
      robotic arm will unload two payloads from the Symphony spacecraft, deploy them, and recapture both.
    </P>

    <P>
      Orbital Robotics will continue to support Symphony Space through integration, testing and on-orbit
      operations as the arm supplier.
    </P>

    <P>
      &ldquo;Symphony Space is building something the industry needs: a place where operators can fly,
      test and bring their hardware home,&rdquo; said Aaron Borger, CEO and co-founder of Orbital
      Robotics. &ldquo;We&rsquo;re building the foundation of space robotics to make space more
      accessible. Our contract aligns both of us synergistically towards our objectives.&rdquo;
    </P>

    <P>
      &ldquo;Robotics is what makes a station a station,&rdquo; said Merry Walker, CEO and co-founder of
      Symphony Space. &ldquo;With Orbital Robotics, we can release a payload, bring it home, and do it
      again. That repeatability is the foundation for everything we&rsquo;ll build next, from servicing
      to repair.&rdquo;
    </P>

    <H3>About Orbital Robotics</H3>
    <P>
      Orbital Robotics is an aerospace startup that builds AI-powered autonomous robotic arms for
      in-orbit servicing, active debris removal, in-space servicing, assembly, and manufacturing (ISAM),
      rendezvous and proximity operations, and lunar and Mars surface operations. The company is
      headquartered in Seattle, Washington, with an additional facility in Huntsville, Alabama. Founded
      by former Blue Origin engineers, the company builds AI-powered autonomous robotic arms for
      in-orbit servicing, lunar surface operations, and Mars.
    </P>

    <H3>About Symphony Space</H3>
    <P>
      Symphony Space is a U.S.-based aerospace startup dedicated to building next-generation
      infrastructure for the space economy. Symphony Space enables commercial, academic, and defense
      sectors to deploy technology faster and more cost-effectively than ever before.
    </P>
    <P>
      Website: <A href="https://www.symphony-space.com">www.symphony-space.com</A>
    </P>

    <Hr />

    <P>
      <strong className="text-orb-text">Media Contact</strong>
      <br />
      William Liu, Chief of Staff
      <br />
      <A href="mailto:wliu@orbital-robots.com">wliu@orbital-robots.com</A>
    </P>
  </OrbArticle>
);

export default OrbSymphonySpace;
