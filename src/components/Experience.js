import React from 'react'
import {
  VerticalTimeline,
  VerticalTimelineElement
} from 'react-vertical-timeline-component'
import 'react-vertical-timeline-component/style.min.css'
import { FaBriefcase } from 'react-icons/fa'

const experienceGroups = [
  [
    {
      year: 'February 2025 - February 2026',
      description: 'IDEMIA IST - Software Development Engineering Intern',
      extraDescription:
        'Handled internal software development testing for identity and security solutions, following payment/security standards under NDA',
      icon: process.env.PUBLIC_URL + '/experiences_icons/idemia.png'
    }
  ],
  [
    {
      year: 'February 2024 - January 2025',
      description: 'HIMTI Binus University Academic Events Manager',
      extraDescription:
        'Responsible for organizing and managing academic events under the association.',
      icon: process.env.PUBLIC_URL + '/experiences_icons/himti.png'
    },
    {
      year: 'February 2023 - January 2024',
      description: 'HIMTI Binus University - Programming Class Division',
      extraDescription:
        'Member of the programming class initiation committee and tutorials for students and outsider.',
      icon: process.env.PUBLIC_URL + '/experiences_icons/himti.png'
    }
  ],
  [
    {
      year: 'February 2024 - January 2025',
      description: 'Nippon Club Binus University - Regional Treasurer',
      extraDescription:
        "Managed club's budget, financial activities, and writing monthly report on the financial situation.",
      icon: process.env.PUBLIC_URL + '/experiences_icons/nippon.png'
    },
    {
      year: 'February 2023 - January 2024',
      description: 'Nippon Club Binus University - Support Division',
      extraDescription:
        'Provided logistical and operational support to club activities.',
      icon: process.env.PUBLIC_URL + '/experiences_icons/nippon.png'
    }
  ],
  [
    {
      year: 'June 2023 - May 2024',
      description: 'Binus University - Research Assistant',
      extraDescription:
        "Assisted in data cleaning of Aerial images and water quality dataset for fishpond's condition monitoring data article paper (https://doi.org/10.1016/j.dib.2023.110009) and submission to ICDXA conference proceedings (https://ieeexplore.ieee.org/document/10470473/).",
      icon: process.env.PUBLIC_URL + '/experiences_icons/binus.png'
    },
    {
      year: 'May 2023 - April 2024',
      description: 'Binus University - Website Maintainer',
      extraDescription:
        'Managed and updated the Indonesian Entrepreneurship Study Program Association website (apski.net), a consortium of entrepreneurship-focused universities.',
      icon: process.env.PUBLIC_URL + '/experiences_icons/binus.png'
    }
  ]
]

const processDescriptionWithLinks = text => {
  const bracketRegex = /\((.*?)\)/g

  return text.split(bracketRegex).map((part, index) => {
    if (index % 2 !== 0) {
      if (part.includes('.')) {
        const href = part.startsWith('http') ? part : `https://${part}`
        return (
          <span key={index}>
            (
            <a
              href={href}
              className='text-blue-400 underline'
              target='_blank'
              rel='noopener noreferrer'
            >
              {part}
            </a>
            )
          </span>
        )
      } else {
        return <span key={index}>({part})</span>
      }
    }
    return <span key={index}>{part}</span>
  })
}

const Experience = () => {
  return (
    <div className='mb-16'>
      <h2 id='experience' className='text-3xl mb-6'>
        Past Experiences
      </h2>
      {experienceGroups.map((experienceList, groupIndex) => (
        <div key={groupIndex} className='mb-10'>
          <VerticalTimeline>
            {experienceList.map((exp, index) => (
              <VerticalTimelineElement
                key={index}
                className='vertical-timeline-element--work'
                visible={true}
                contentStyle={{
                  background: 'rgba(33, 41, 54, 0.2)',
                  backdropFilter: 'blur(7px)',
                  boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  color: '#fff'
                }}
                contentArrowStyle={{
                  borderRight: '7px solid rgba(255, 255, 255, 0.3)'
                }}
                date={exp.year}
                iconStyle={{
                  background: '#fff',
                  boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  padding: '2px',
                  overflow: 'hidden'
                }}
                icon={
                  exp.icon ? (
                    <img
                      src={exp.icon}
                      alt='icon'
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        objectFit: 'cover'
                      }}
                    />
                  ) : (
                    <FaBriefcase />
                  )
                }
              >
                <h3 className='text-xl '>{exp.year}</h3>
                <p>
                  <strong>{exp.description.split(',')[0]}</strong>
                  {exp.description.includes(',') &&
                    exp.description.substring(exp.description.indexOf(','))}
                </p>
                {exp.extraDescription && (
                  <p className='text-sm  mt-2'>
                    {processDescriptionWithLinks(exp.extraDescription)}
                  </p>
                )}
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
          {groupIndex < experienceGroups.length - 1 && (
            <hr className='border-dotted border-t border-white-800 mt-8 mb-8' />
          )}
        </div>
      ))}
    </div>
  )
}

export default Experience
