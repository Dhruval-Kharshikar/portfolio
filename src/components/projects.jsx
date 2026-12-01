import './projects.css'
import Footer from './footer'
import NavigationBar from './navigationbar'
import pr1 from '../assets/projects/pr1.png'
import pr2 from '../assets/projects/pr2.png'
import pr3 from '../assets/projects/pr3.png'
import pr4 from '../assets/projects/pr4.png'
import pr5 from '../assets/projects/pr5.png'

function Projects( {value, opv, setflag}) {

  function clickf(){
    value("30em")
    return setTimeout(()=>{
      setflag(false)
      opv(0)
    },200)
  }

  const projects = [
    {
      img : pr1,
      name : 'QuickScorer App',
      description : 'I made this app using Node JS and react from which user can login and access data from the database of MongoDB.',
      stack : ['React', 'Node JS', 'Express JS', 'MongoDB'],
      git : 'https://github.com/Dhruval-Kharshikar/Quickscore',
      link : 'https://quickscore-web.netlify.app/'
    },
    {
      img : pr3,
      name : 'Event Hoster',
      description : 'EventHoster helps user to find the nearby events organised in their city and also lets organisers host their event',
      stack : ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
      git : 'https://github.com/Dhruval-Kharshikar/event-hoster',
      link : 'https://event-hoster.netlify.app/'
    },
    {
      img : pr2,
      name : 'Notes Tracker app',
      description : 'A website for organising notes with CRUD operations',
      stack : ['HTML', 'CSS', 'JavaScript'],
      git : 'https://github.com/Dhruval-Kharshikar/marquueprojects/tree/main/Batch-8-49/todo-list',
      link : 'https://notes-tracker-project.netlify.app/'
    },
    {
      img : pr5,
      name : 'BookMyShow Clone',
      description : 'BookMyShow Clone created using only HTML and CSS clearifying my concepts about basic CSS and flexbox',
      stack : ['HTML', 'CSS'],
      git : 'https://github.com/Dhruval-Kharshikar/marquueprojects/tree/main/Batch-8-49/bookmyshow',
      link : 'https://bokmyshow-web.netlify.app/'
    },
    {
      img : pr4,
      name : 'AdminLTE Dashboard',
      description : 'I made this Dashboard clone using flexbox and grid, with only css (no javaScript)',
      stack : ['HTML', 'CSS'],
      git : 'https://github.com/Dhruval-Kharshikar/marquueprojects/tree/main/Batch-8-49/dashboard',
      link : 'https://event-hoster.netlify.app/'
    }
  ]


  return (
    <div className='projects'>
      <NavigationBar
        title="Projects"
        accentColor="#ff4f4f"
        backgroundColor="rgba(0, 0, 0, 0.82)"
        buttonTextColor="#350505"
        onBack={clickf}
      />

      <main className='main-body-pr'>
        <div className='pr-intro'>
          <h1>Introducing some <span>Projects</span> showcasing my <span>Skills.</span></h1>
          <p className='pr-summary'>
            Explore the projects I have built to apply my skills, solve practical problems, and create useful digital solutions.
          </p>
        </div>

        <div className='console-parent'>
          <p>My Projects</p>
          <div className="project-console">

            {projects.map((project) => (
              <div className="project-group" key={project.name}>
              <div className='project-left'>
                <div className="project-img">
                  <img src={project.img} alt="" />
                </div>
                <div className="project-title">{project.name}</div>
              </div>
              <div className='project-right'>
                <div className="project-description">{project.description}</div>
                <div>
                  <div className="project-stack">
                    <span className="project-stack-label">Stack:</span>
                    <div className="project-stack-tags">
                      {project.stack.map((technology) => (
                        <span className="project-stack-tag" key={technology}>{technology}</span>
                      ))}
                    </div>
                  </div>
                  <div className="project-link">
                    <a href={project.git} target="_blank"> view Code</a>
                    <a href={project.link} target="_blank"> view Project</a>
                    </div>
                </div>
              </div>
            </div>
            ))}

          </div>
        </div>
      </main>
      <Footer opv={opv} currentPage={2} />
    </div>
  )
}

export default Projects
