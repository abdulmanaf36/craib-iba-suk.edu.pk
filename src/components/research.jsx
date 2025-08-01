import React from "react";
import "./research.css";

export const Research = () => {
  const researchPapers = [
    {
      id: 1,
      title:
        "Fake Reviews Detection on E-Commerce Websites Using Novel User Behavioral Features: An Experimental Study",
      authors:
        "N. Mughal, G. Mujtaba, M. H. Mughal, A. Manaf, and Zainab Kamangar",
      journal:
        "ACM Transactions on Asian and Low-Resource Language Information Processing",
      volume: "",
      pages: "",
      year: "2025",
      doi: "https://doi.org/10.1145/3748493",
      category: "Data Mining",
    },
    {
      id: 2,
      title:
        "Aerial Image Classification in Post Flood Scenarios Using Robust Deep Learning and Explainable Artificial Intelligence",
      authors:
        "A. Manaf, N. Mughal, K. R. Talpur, B. A. Talpur, G. Mujtaba, and S. R. Talpur",
      journal: "IEEE Access",
      volume: "vol. 13",
      pages: "pp. 35973–35984",
      year: "2025",
      doi: "https://doi.org/10.1109/access.2025.3543078",
      category: "Deep Learning",
    },
    {
      id: 3,
      title:
        "Comparative Analysis of Deep Natural Networks and Large Language Models for Aspect-Based Sentiment Analysis",
      authors: "N. Mughal, G. Mujtaba, S. Shaikh, A. Kumar, and S. M. Daudpota",
      journal: "IEEE Access",
      volume: "vol. 12",
      pages: "pp. 60943–60959",
      year: "2024",
      doi: "https://doi.org/10.1109/access.2024.3386969",
      category: "Machine Learning",
    },
    {
      id: 4,
      title: "NAO Robot's Vision Control and Kick Motion Generation",
      authors:
        "A. R. Soomro, M. A. Khan, B. A. Arain, N. Mughal, and G. Mujtaba",
      journal: "VFAST Transactions on Software Engineering",
      volume: "vol. 12, no. 2",
      pages: "pp. 132–141",
      year: "2024",
      doi: "https://doi.org/10.21015/vtse.v12i2.1836",
      category: "Robotics",
    },
    {
      id: 5,
      title:
        "Image Caption Generation Related to Object Detection and Colour Recognition Using Transformer-Decoder",
      authors:
        "Zainab Umair Kamangar, G. M. Shaikh, S. Hassan, N. Mughal, and Umair Ayaz Kamangar",
      journal: "Conference Proceedings",
      volume: "",
      pages: "pp. 1–5",
      year: "2023",
      doi: "https://doi.org/10.1109/icomet57998.2023.10099161",
      category: "Computer Vision",
    },
    {
      id: 6,
      title: "Multi-object tracking: a systematic literature review",
      authors: "S. Hassan, G. Mujtaba, A. Rajput, and N. Fatima",
      journal: "Multimedia Tools and Applications",
      volume: "vol. 83, no. 14",
      pages: "pp. 43439–43492",
      year: "2023",
      doi: "https://doi.org/10.1007/s11042-023-17297-3",
      category: "Computer Vision",
    },
    {
      id: 7,
      title:
        "A novel offline handwritten text recognition technique to convert ruled-line text into digital text through deep neural networks",
      authors: "F. Qureshi, A. Rajput, G. Mujtaba, and N. Fatima",
      journal: "Multimedia Tools and Applications",
      volume: "vol. 81, no. 13",
      pages: "pp. 18223–18249",
      year: "2022",
      doi: "https://doi.org/10.1007/s11042-022-12097-7",
      category: "Deep Learning",
    },
    {
      id: 8,
      title:
        "Prediction of Pakistani Honey Authenticity Through Machine Learning",
      authors:
        "N. Fatima, G. Mujtaba, A. Akhanzada, k. Ali, Z. Hussain Shaikh, and B. Rabia",
      journal: "IEEE Access",
      volume: "vol. 10",
      pages: "pp. 87508–87521",
      year: "2022",
      doi: "https://doi.org/10.1109/access.2022.3199021",
      category: "Machine Learning",
    },
  ];

  const categories = [
    ...new Set(researchPapers.map((paper) => paper.category)),
  ];
  const years = [...new Set(researchPapers.map((paper) => paper.year))].sort(
    (a, b) => b - a
  );

  const [selectedCategory, setSelectedCategory] = React.useState("All");
  const [selectedYear, setSelectedYear] = React.useState("All");
  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredPapers = researchPapers.filter((paper) => {
    const matchesCategory =
      selectedCategory === "All" || paper.category === selectedCategory;
    const matchesYear = selectedYear === "All" || paper.year === selectedYear;
    const matchesSearch =
      paper.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paper.authors.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesYear && matchesSearch;
  });

  // Group papers by year for display
  const papersByYear = years.reduce((acc, year) => {
    acc[year] = filteredPapers.filter((paper) => paper.year === year);
    return acc;
  }, {});

  return (
    <div id="research" className="research-section">
      <div className="container">
        <div className="section-title">
          <h2>Research Publications</h2>
          <p>
            Explore our cutting-edge research contributions to the field of
            technology and artificial intelligence
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="research-controls">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search papers by title or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <i className="fa fa-search search-icon"></i>
          </div>

          <div className="filter-row">
            <div className="category-filters">
              <h4>Category:</h4>
              <div>
                <button
                  className={`filter-btn ${
                    selectedCategory === "All" ? "active" : ""
                  }`}
                  onClick={() => setSelectedCategory("All")}
                >
                  All Categories
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    className={`filter-btn ${
                      selectedCategory === category ? "active" : ""
                    }`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="year-filters">
              <h4>Year:</h4>
              <div>
                <button
                  className={`filter-btn ${
                    selectedYear === "All" ? "active" : ""
                  }`}
                  onClick={() => setSelectedYear("All")}
                >
                  All Years
                </button>
                {years.map((year) => (
                  <button
                    key={year}
                    className={`filter-btn ${
                      selectedYear === year ? "active" : ""
                    }`}
                    onClick={() => setSelectedYear(year)}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="research-stats">
          <div className="stat-item">
            <div className="stat-number">{researchPapers.length}</div>
            <div className="stat-label">Total Publications</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{categories.length}</div>
            <div className="stat-label">Research Areas</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{years.length}</div>
            <div className="stat-label">Years Active</div>
          </div>
        </div>

        {/* Research Papers by Year */}
        {selectedYear === "All" &&
        selectedCategory === "All" &&
        searchTerm === "" ? (
          // Show grouped by year when no filters are applied
          <div className="papers-by-year">
            {years.map(
              (year) =>
                papersByYear[year].length > 0 && (
                  <div key={year} className="year-section">
                    <h3 className="year-title">{year}</h3>
                    <div className="research-grid">
                      {papersByYear[year].map((paper, index) => (
                        <div
                          key={paper.id}
                          className="research-card"
                          style={{ animationDelay: `${index * 0.1}s` }}
                        >
                          <div className="card-header">
                            <div className="category-badge">
                              {paper.category}
                            </div>
                            <div className="year-badge">{paper.year}</div>
                          </div>

                          <div className="card-content">
                            <h4 className="paper-title">{paper.title}</h4>
                            <p className="paper-authors">{paper.authors}</p>

                            <div className="paper-details">
                              <div className="journal-info">
                                <strong>{paper.journal}</strong>
                                {paper.volume && <span>, {paper.volume}</span>}
                                {paper.pages && <span>, {paper.pages}</span>}
                              </div>
                            </div>
                          </div>

                          <div className="card-footer">
                            <a
                              href={paper.doi}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="doi-link"
                            >
                              <i className="fa fa-external-link"></i>
                              View Paper
                            </a>
                            <button className="cite-btn">
                              <i className="fa fa-quote-right"></i>
                              Cite
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
            )}
          </div>
        ) : (
          // Show filtered results in a single grid
          <div className="research-grid">
            {filteredPapers.map((paper, index) => (
              <div
                key={paper.id}
                className="research-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="card-header">
                  <div className="category-badge">{paper.category}</div>
                  <div className="year-badge">{paper.year}</div>
                </div>

                <div className="card-content">
                  <h4 className="paper-title">{paper.title}</h4>
                  <p className="paper-authors">{paper.authors}</p>

                  <div className="paper-details">
                    <div className="journal-info">
                      <strong>{paper.journal}</strong>
                      {paper.volume && <span>, {paper.volume}</span>}
                      {paper.pages && <span>, {paper.pages}</span>}
                    </div>
                  </div>
                </div>

                <div className="card-footer">
                  <a
                    href={paper.doi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="doi-link"
                  >
                    <i className="fa fa-external-link"></i>
                    View Paper
                  </a>
                  <button className="cite-btn">
                    <i className="fa fa-quote-right"></i>
                    Cite
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredPapers.length === 0 && (
          <div className="no-results">
            <i className="fa fa-search"></i>
            <h3>No papers found</h3>
            <p>Try adjusting your search terms or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};
