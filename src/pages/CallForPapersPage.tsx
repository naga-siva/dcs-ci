import { ConferenceLayout } from "@/components/layout/ConferenceLayout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FileText, ExternalLink, BookOpen, ArrowRight, CheckCircle } from "lucide-react";

const CallForPapersPage = () => {
  return (
    <ConferenceLayout>
      {/* Page header */}
      <div className="border-b bg-card">
        <div className="section-container">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
            <FileText className="h-4 w-4" />
            Now Accepting Submissions
          </span>
          <h1 className="text-foreground">Call for Papers</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            We invite original research contributions addressing the design, implementation, and assurance of cyber-secure critical infrastructure systems.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="section-container prose-academic">
        <section className="mb-12">
          <h2 className="mb-6">Invitation to Contribute</h2>
          
          <p>
            The Design of Cyber-Secure Critical Infrastructure (DCS-CI) 26 conference invites researchers, practitioners, and thought leaders to submit original work that advances our collective understanding of how to design, deploy, and maintain secure critical infrastructure systems.
          </p>

          <p>
            We welcome submissions from diverse disciplinary perspectives, including computer science, control systems engineering, security studies, public policy, and operations management. Interdisciplinary contributions that bridge theoretical innovation with practical application are particularly encouraged.
          </p>

          <p>
            The conference seeks work that is rigorous, relevant, and actionable—research that not only advances academic knowledge but also informs the practices of infrastructure operators, system integrators, and regulatory bodies.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="mb-6">Submission Platform</h2>
          
          <div className="conference-card">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <ExternalLink className="h-6 w-6 text-accent" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2 text-lg font-semibold">EasyChair Submission System</h3>
                <p className="mb-4 text-muted-foreground">
                  All submissions must be made through the EasyChair conference management system. 
                  Authors will need to create an EasyChair account if they do not already have one.
                </p>
                <Button variant="cta" asChild>
                  <a href="https://easychair.org" target="_blank" rel="noopener noreferrer">
                    Submit via EasyChair
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6">Paper Types and Requirements</h2>
          
          <div className="conference-card mb-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="mb-2 text-lg font-semibold">Long Papers</h3>
                <p className="mb-2 text-muted-foreground">
                  12–30 pages in Springer CCIS format
                </p>
                <p className="text-sm text-muted-foreground">
                  Full research papers presenting substantial original contributions, including theoretical frameworks, 
                  empirical studies, system designs, or comprehensive case studies. Papers should include thorough 
                  literature review, clear methodology, and rigorous evaluation.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border bg-muted/50 p-4">
            <h4 className="mb-2 font-semibold">Formatting Requirements</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
                <span>Papers must follow Springer CCIS formatting guidelines</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
                <span>Submit in PDF format with all fonts embedded</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
                <span>Include an abstract of no more than 250 words</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-success" />
                <span>Anonymize submissions for double-blind review</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6">Publication Venue</h2>
          
          <div className="topic-card">
            <h3 className="mb-3 text-lg font-semibold">
              Communications in Computer and Information Science (CCIS)
            </h3>
            <p className="mb-4 text-muted-foreground">
              Accepted papers will be published in the Springer Nature CCIS series, a well-established 
              publication venue for computer science research. CCIS volumes are indexed in major databases 
              including DBLP, Google Scholar, and Scopus.
            </p>
            <p className="text-sm text-muted-foreground">
              <strong>Publisher:</strong> Springer Nature
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-6">Encouraging Interdisciplinary and Practice-Informed Submissions</h2>
          
          <p>
            DCS-CI 26 particularly welcomes submissions that:
          </p>

          <ul>
            <li>
              Bridge academic research with operational practice in critical infrastructure settings
            </li>
            <li>
              Present case studies from real-world deployments, including lessons learned from security incidents or exercises
            </li>
            <li>
              Integrate perspectives from multiple disciplines (e.g., computer science, engineering, policy, organizational behavior)
            </li>
            <li>
              Address emerging challenges such as AI/ML in infrastructure, supply chain security, or regulatory compliance
            </li>
            <li>
              Propose novel methodologies for security assessment, testing, or assurance
            </li>
          </ul>

          <p>
            The program committee recognizes that some of the most impactful contributions emerge from 
            practitioners reflecting on operational experience. We encourage submissions from industry 
            professionals, even if the work does not conform to traditional academic paper structures, 
            provided it offers rigorous and generalizable insights.
          </p>
        </section>

        {/* Call to action */}
        <div className="mt-12 rounded-lg border-l-4 border-l-accent bg-accent/5 p-6">
          <h3 className="mb-2">Ready to Submit?</h3>
          <p className="mb-4 text-muted-foreground">
            Review our topics of interest and submission guidelines before preparing your paper.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="cta" asChild>
              <Link to="/topics">
                View Topics of Interest
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/submission">
                Submission Instructions
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/dates">
                Important Dates
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </ConferenceLayout>
  );
};

export default CallForPapersPage;
