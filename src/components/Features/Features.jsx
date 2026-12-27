import React from 'react'
import './Features.css'
import img1 from "./assets/img1.svg";
import img2 from "./assets/img2.svg";
import img3 from "./assets/img3.svg";
import Feature from './Feature';

const Features = () => {

    const features = [
        {
            id: 1,
            title: "Collboration Teams",
            description: "Here you can handle projects together with team virtually",
            image: img1
        },
        {
            id: 2,
            title: "Cloud Storage",
            description: "No nedd to worry about storage because we provide storage up to 2 TB",
            image: img2
        },
        {
            id: 3,
            title: "Daily Analytics",
            description: "We always provide useful informatin to make it easier for you every day",
            image: img3
        }
    ]

  return (
    <div className='features'>
      <div className="features-head">
        <h2>Our Features you cab get</h2>
        <p>We offer a variety of interesting features that you can help increase yor productivity at work and manage your projrct esaly</p>
        <button>Get Started</button>
      </div>
      <div className="features-body">
            {
                features.map((feature) => (
                    <Feature key={feature.id} feature={feature} />
                ))
            }
        </div>
    </div>
  )
}

export default Features
