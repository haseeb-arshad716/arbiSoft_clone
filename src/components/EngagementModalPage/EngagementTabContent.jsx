import React from 'react'
import aws from '../../assets/images/aws.svg';
import dJango from '../../assets/images/angular.svg';
import typeScript from '../../assets/images/typescript-icon.svg';
import javascript from '../../assets/images/javascript.svg';
import nodeJs from '../../assets/images/node-js.svg';
import postgre from '../../assets/images/postgresql.svg';
import apple from '../../assets/images/apple-logo.svg';
import freePik from '../../assets/images/freePikSvg.svg';

const scoreData = [
    {
        id: 1,
        title: '18 +',
        description: 'Years building custom solutions and applications'
    },
    {
        id: 2,
        title: '550+ ',
        description: 'Projects Delivered'
    },
    {
        id: 3,
        title: '800+ ',
        description: 'Specialists with decades of experience'
    }
]
const imgData = [
    {
        id: 1,
        img: aws
    },
    {
        id: 2,
        img: dJango
    },
    {
        id: 3,
        img: typeScript
    },
    {
        id: 4,
        img: javascript
    },
    {
        id: 5,
        img: nodeJs
    },
    {
        id: 6,
        img: postgre
    },

    {
        id: 7,
        img: apple
    },

    {
        id: 8,
        img: freePik
    }
]
const EngagementTabContent = ({title, desc}) => {
    return (
        <div className="main-content-tab ">
            <div className="main-content-container">
                <p className="title-arbisoft">
                {title}
                </p>
                <p className="desc">
                    {desc}
                </p>
                <div className="score-container">
                    <p className="title-arbisoft">The ArbiSoft Factor</p>

                    <div className="row mt-3">
                        {scoreData.map((item) => (
                            <div className="col-lg-4 mb-3" key={item.id}>
                                <div className="p-3 h-100" style={{ borderRadius: "10px" }}>
                                    <h1>{item.title}</h1>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="technologies-employeed-container">
                    <h4>Technologies Employed</h4>

                    <div className="d-flex flex-wrap gap-3 mt-3 justify-content-center ">
                        {imgData.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white p-3 d-flex align-items-center justify-content-center"
                                style={{ borderRadius: "10px", border: "1px solid #D2D2D2" }} >
                                <img src={item.img} alt="" width="60" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EngagementTabContent
