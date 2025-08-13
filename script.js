// Global state
let currentBuyerStep = 1
let currentSellerStep = 1
const currentBuyerCard = 0
const buyerCards = []

// Page navigation
function showLanding() {
  hideAllPages()
  document.getElementById("landing-page").classList.add("active")
}

function showLogin() {
  hideAllPages()
  // Would show login page if implemented
  console.log("Login page would be shown")
}

function showSignup(role = null) {
  hideAllPages()
  document.getElementById("signup-page").classList.add("active")
  if (role) {
    selectRole(role)
  }
}

function selectRole(role) {
  // Remove previous selections
  document.querySelectorAll(".role-card").forEach((card) => {
    card.classList.remove("selected")
  })

  // Add selection to clicked card
  event.target.closest(".role-card").classList.add("selected")

  // Store role and proceed after a short delay
  setTimeout(() => {
    if (role === "buyer") {
      showBuyerOnboarding()
    } else if (role === "seller") {
      showSellerOnboarding()
    }
  }, 500)
}

function hideAllPages() {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active")
  })
}

// Buyer onboarding
function showBuyerOnboarding() {
  hideAllPages()
  document.getElementById("buyer-onboarding").classList.add("active")
  updateBuyerProgress()
}

function nextBuyerStep() {
  if (currentBuyerStep < 5) {
    // Hide current step
    document.querySelector(`.onboarding-step[data-step="${currentBuyerStep}"]`).classList.remove("active")

    currentBuyerStep++

    // Show next step
    document.querySelector(`.onboarding-step[data-step="${currentBuyerStep}"]`).classList.add("active")

    updateBuyerProgress()
    updateBuyerButtons()
  } else {
    // Complete onboarding
    completeBuyerOnboarding()
  }
}

function prevBuyerStep() {
  if (currentBuyerStep > 1) {
    // Hide current step
    document.querySelector(`.onboarding-step[data-step="${currentBuyerStep}"]`).classList.remove("active")

    currentBuyerStep--

    // Show previous step
    document.querySelector(`.onboarding-step[data-step="${currentBuyerStep}"]`).classList.add("active")

    updateBuyerProgress()
    updateBuyerButtons()
  }
}

function updateBuyerProgress() {
  const progress = (currentBuyerStep / 5) * 100
  document.getElementById("buyer-progress").style.width = `${progress}%`
  document.getElementById("buyer-step").textContent = currentBuyerStep
}

function updateBuyerButtons() {
  const prevBtn = document.getElementById("buyer-prev-btn")
  const nextBtn = document.getElementById("buyer-next-btn")

  if (currentBuyerStep === 1) {
    prevBtn.style.display = "none"
  } else {
    prevBtn.style.display = "block"
  }

  if (currentBuyerStep === 5) {
    nextBtn.textContent = "Complete Setup"
  } else {
    nextBtn.textContent = "Continue"
  }
}

function completeBuyerOnboarding() {
  // Would typically save data and redirect to buyer dashboard
  alert("Buyer onboarding complete! You would now be redirected to your buyer dashboard.")
  showLanding()
}

// Seller onboarding
function showSellerOnboarding() {
  hideAllPages()
  document.getElementById("seller-onboarding").classList.add("active")
  updateSellerProgress()
}

function nextSellerStep() {
  if (currentSellerStep < 6) {
    // Hide current step
    document
      .querySelector(`#seller-onboarding .onboarding-step[data-step="${currentSellerStep}"]`)
      .classList.remove("active")

    currentSellerStep++

    // Show next step
    document
      .querySelector(`#seller-onboarding .onboarding-step[data-step="${currentSellerStep}"]`)
      .classList.add("active")

    updateSellerProgress()
    updateSellerButtons()
  } else {
    // Complete onboarding
    completeSellerOnboarding()
  }
}

function prevSellerStep() {
  if (currentSellerStep > 1) {
    // Hide current step
    document
      .querySelector(`#seller-onboarding .onboarding-step[data-step="${currentSellerStep}"]`)
      .classList.remove("active")

    currentSellerStep--

    // Show previous step
    document
      .querySelector(`#seller-onboarding .onboarding-step[data-step="${currentSellerStep}"]`)
      .classList.add("active")

    updateSellerProgress()
    updateSellerButtons()
  }
}

function updateSellerProgress() {
  const progress = (currentSellerStep / 6) * 100
  document.getElementById("seller-progress").style.width = `${progress}%`
  document.getElementById("seller-step").textContent = currentSellerStep
}

function updateSellerButtons() {
  const prevBtn = document.getElementById("seller-prev-btn")
  const nextBtn = document.getElementById("seller-next-btn")

  if (currentSellerStep === 1) {
    prevBtn.style.display = "none"
  } else {
    prevBtn.style.display = "block"
  }

  if (currentSellerStep === 6) {
    nextBtn.textContent = "Complete Setup"
  } else {
    nextBtn.textContent = "Continue"
  }
}

function completeSellerOnboarding() {
  showSellerDashboard()
}

// Seller dashboard
function showSellerDashboard() {
  hideAllPages()
  document.getElementById("seller-dashboard").classList.add("active")
  showSellerSection("discover")
}

function showSellerSection(section) {
  // Hide all sections
  document.querySelectorAll(".dashboard-section").forEach((sec) => {
    sec.classList.remove("active")
  })

  // Remove active from nav items
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.remove("active")
  })

  // Show selected section
  document.getElementById(`${section}-section`).classList.add("active")

  // Add active to nav item
  document.querySelector(`[onclick="showSellerSection('${section}')"]`).classList.add("active")
}

// Card swiping functionality
function swipeCard(action) {
  const currentCard = document.querySelector(".buyer-card:first-child")
  const cardsStack = document.querySelector(".buyer-cards-stack")

  if (!currentCard) return

  // Add swipe animation
  if (action === "accept") {
    currentCard.style.transform = "translateX(100%) rotate(20deg)"
    currentCard.style.opacity = "0"

    // Show match notification (simplified)
    setTimeout(() => {
      alert("It's a match! 🎉 You can now start the deal process.")
    }, 300)
  } else if (action === "reject") {
    currentCard.style.transform = "translateX(-100%) rotate(-20deg)"
    currentCard.style.opacity = "0"
  }

  // Remove card after animation
  setTimeout(() => {
    currentCard.remove()

    // Update remaining cards positions
    const remainingCards = document.querySelectorAll(".buyer-card")
    remainingCards.forEach((card, index) => {
      if (index === 0) {
        card.style.transform = "scale(1) translateY(0)"
        card.style.zIndex = "1"
        card.style.opacity = "1"
      } else if (index === 1) {
        card.style.transform = "scale(0.95) translateY(10px)"
        card.style.zIndex = "0"
        card.style.opacity = "0.7"
      } else if (index === 2) {
        card.style.transform = "scale(0.9) translateY(20px)"
        card.style.zIndex = "-1"
        card.style.opacity = "0.4"
      }
    })

    // Show "no more cards" if no cards left
    if (remainingCards.length === 0) {
      document.querySelector(".no-more-cards").classList.add("active")
    }
  }, 300)
}

function refreshBuyerCards() {
  // Simulate loading new cards
  document.querySelector(".no-more-cards").classList.remove("active")

  // Would typically fetch new buyer profiles from API
  alert("New buyer profiles loaded! (This would fetch real data in production)")
}

function showBuyerProfile(buyerId) {
  const modal = document.getElementById("buyer-profile-modal")
  const content = modal.querySelector(".buyer-profile-content")

  // Simulate loading buyer profile data
  const buyerData = {
    1: {
      name: "Michael Chen",
      title: "Serial Entrepreneur",
      avatar: "/professional-businessman.png",
      bio: "Experienced entrepreneur with a track record of successfully acquiring and scaling SaaS businesses. I focus on companies with strong recurring revenue models and growth potential.",
      experience: "15+ years in tech",
      acquisitions: "3 successful acquisitions",
      budget: "$2M available",
      timeline: "3-6 months",
      industries: ["Technology", "SaaS", "E-commerce"],
      background: "Former VP of Engineering at major tech company, MBA from Stanford",
    },
    2: {
      name: "Sarah Johnson",
      title: "Private Equity Partner",
      avatar: "/professional-businesswoman.png",
      bio: "I lead acquisitions for a mid-market private equity firm specializing in profitable service businesses. We provide both capital and operational expertise to help businesses scale.",
      experience: "20+ years in M&A",
      acquisitions: "12 successful acquisitions",
      budget: "$5M available",
      timeline: "Immediate",
      industries: ["Services", "Healthcare", "Manufacturing"],
      background: "Former investment banker, CPA, extensive operational experience",
    },
  }

  const buyer = buyerData[buyerId]

  content.innerHTML = `
        <div class="buyer-profile-header">
            <img src="${buyer.avatar}" alt="${buyer.name}" class="profile-avatar">
            <div class="profile-info">
                <h3>${buyer.name}</h3>
                <p class="profile-title">${buyer.title}</p>
                <div class="profile-stats">
                    <span>${buyer.experience}</span>
                    <span>${buyer.acquisitions}</span>
                    <span>${buyer.budget}</span>
                </div>
            </div>
        </div>
        
        <div class="profile-details">
            <div class="detail-section">
                <h4>About</h4>
                <p>${buyer.bio}</p>
            </div>
            
            <div class="detail-section">
                <h4>Background</h4>
                <p>${buyer.background}</p>
            </div>
            
            <div class="detail-section">
                <h4>Target Industries</h4>
                <div class="industry-tags">
                    ${buyer.industries.map((industry) => `<span class="industry-tag">${industry}</span>`).join("")}
                </div>
            </div>
            
            <div class="detail-section">
                <h4>Timeline</h4>
                <p>${buyer.timeline}</p>
            </div>
        </div>
        
        <div class="profile-actions">
            <button class="btn-secondary" onclick="closeBuyerProfile()">Close</button>
            <button class="btn-primary" onclick="acceptBuyer(${buyerId})">Accept Match</button>
        </div>
    `

  modal.classList.add("active")
}

function closeBuyerProfile() {
  document.getElementById("buyer-profile-modal").classList.remove("active")
}

function acceptBuyer(buyerId) {
  closeBuyerProfile()
  swipeCard("accept")
}

// Deal room functionality
function startDealProcess(matchId) {
  showDealRoom()
}

function continueDeal(dealId) {
  showDealRoom()
}

function showDealRoom() {
  hideAllPages()
  document.getElementById("deal-room").classList.add("active")
  showDealSection("overview")
}

function showDealSection(section) {
  // Hide all deal sections
  document.querySelectorAll(".deal-section").forEach((sec) => {
    sec.classList.remove("active")
  })

  // Remove active from menu items
  document.querySelectorAll(".menu-item").forEach((item) => {
    item.classList.remove("active")
  })

  // Show selected section
  document.getElementById(`${section}-section`).classList.add("active")

  // Add active to menu item
  document.querySelector(`[onclick="showDealSection('${section}')"]`).classList.add("active")
}

function viewDealDetails(dealId) {
  showDealRoom()
}

function openDealRoom(dealId) {
  showDealRoom()
}

function viewMatchProfile(matchId) {
  showBuyerProfile(matchId)
}

// Option button selection
document.addEventListener("DOMContentLoaded", () => {
  // Handle option button selections
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("option-btn")) {
      const parent = e.target.parentElement

      // Remove selection from siblings
      parent.querySelectorAll(".option-btn").forEach((btn) => {
        btn.classList.remove("selected")
      })

      // Add selection to clicked button
      e.target.classList.add("selected")
    }

    if (e.target.classList.contains("industry-card")) {
      e.target.classList.toggle("selected")
    }
  })

  // Add some sample buyer cards for demo
  initializeBuyerCards()
})

function initializeBuyerCards() {
  // Cards are already in HTML, just ensure proper stacking
  const cards = document.querySelectorAll(".buyer-card")
  cards.forEach((card, index) => {
    if (index === 0) {
      card.style.transform = "scale(1) translateY(0)"
      card.style.zIndex = "1"
      card.style.opacity = "1"
    } else if (index === 1) {
      card.style.transform = "scale(0.95) translateY(10px)"
      card.style.zIndex = "0"
      card.style.opacity = "0.7"
    } else {
      card.style.transform = "scale(0.9) translateY(20px)"
      card.style.zIndex = "-1"
      card.style.opacity = "0.4"
    }
  })
}

// Add touch/drag support for mobile swiping
let startX = 0
let currentX = 0
let cardBeingDragged = null

document.addEventListener("touchstart", handleTouchStart, { passive: true })
document.addEventListener("touchmove", handleTouchMove, { passive: true })
document.addEventListener("touchend", handleTouchEnd, { passive: true })

document.addEventListener("mousedown", handleMouseDown)
document.addEventListener("mousemove", handleMouseMove)
document.addEventListener("mouseup", handleMouseEnd)

function handleTouchStart(e) {
  const card = e.target.closest(".buyer-card")
  if (card && card === document.querySelector(".buyer-card:first-child")) {
    startX = e.touches[0].clientX
    cardBeingDragged = card
  }
}

function handleTouchMove(e) {
  if (!cardBeingDragged) return

  currentX = e.touches[0].clientX
  const diffX = currentX - startX
  const rotation = diffX * 0.1

  cardBeingDragged.style.transform = `translateX(${diffX}px) rotate(${rotation}deg)`
  cardBeingDragged.style.opacity = Math.max(0.5, 1 - Math.abs(diffX) / 300)
}

function handleTouchEnd(e) {
  if (!cardBeingDragged) return

  const diffX = currentX - startX

  if (Math.abs(diffX) > 100) {
    // Swipe detected
    if (diffX > 0) {
      swipeCard("accept")
    } else {
      swipeCard("reject")
    }
  } else {
    // Snap back
    cardBeingDragged.style.transform = "translateX(0) rotate(0deg)"
    cardBeingDragged.style.opacity = "1"
  }

  cardBeingDragged = null
  startX = 0
  currentX = 0
}

function handleMouseDown(e) {
  const card = e.target.closest(".buyer-card")
  if (card && card === document.querySelector(".buyer-card:first-child")) {
    startX = e.clientX
    cardBeingDragged = card
    card.style.cursor = "grabbing"
  }
}

function handleMouseMove(e) {
  if (!cardBeingDragged) return

  currentX = e.clientX
  const diffX = currentX - startX
  const rotation = diffX * 0.1

  cardBeingDragged.style.transform = `translateX(${diffX}px) rotate(${rotation}deg)`
  cardBeingDragged.style.opacity = Math.max(0.5, 1 - Math.abs(diffX) / 300)
}

function handleMouseEnd(e) {
  if (!cardBeingDragged) return

  const diffX = currentX - startX

  if (Math.abs(diffX) > 100) {
    // Swipe detected
    if (diffX > 0) {
      swipeCard("accept")
    } else {
      swipeCard("reject")
    }
  } else {
    // Snap back
    cardBeingDragged.style.transform = "translateX(0) rotate(0deg)"
    cardBeingDragged.style.opacity = "1"
  }

  cardBeingDragged.style.cursor = "grab"
  cardBeingDragged = null
  startX = 0
  currentX = 0
}

// AI-powered deal analysis functionality
function generateDealAnalysis() {
  const analysisContainer = document.getElementById("ai-analysis-content")

  // Simulate AI analysis loading
  analysisContainer.innerHTML = `
    <div class="loading-spinner">
      <div class="spinner"></div>
      <p>AI analyzing deal structure...</p>
    </div>
  `

  setTimeout(() => {
    analysisContainer.innerHTML = `
      <div class="analysis-result">
        <div class="analysis-score">
          <div class="score-circle">
            <span class="score">8.7</span>
            <span class="score-label">Deal Score</span>
          </div>
        </div>
        
        <div class="analysis-sections">
          <div class="analysis-section">
            <h4>🎯 Key Strengths</h4>
            <ul>
              <li>Strong recurring revenue model (85% MRR)</li>
              <li>Experienced management team staying post-acquisition</li>
              <li>Growing market with 15% YoY expansion</li>
              <li>Solid customer retention rate (92%)</li>
            </ul>
          </div>
          
          <div class="analysis-section">
            <h4>⚠️ Risk Factors</h4>
            <ul>
              <li>Customer concentration (top 3 clients = 40% revenue)</li>
              <li>Aging technology stack needs modernization</li>
              <li>Limited international presence</li>
            </ul>
          </div>
          
          <div class="analysis-section">
            <h4>💡 Recommendations</h4>
            <ul>
              <li>Negotiate 18-month earnout to mitigate customer risk</li>
              <li>Budget $200K for technology upgrades in Year 1</li>
              <li>Consider 6.5x EBITDA multiple given growth trajectory</li>
            </ul>
          </div>
        </div>
      </div>
    `
  }, 2000)
}

// Document management functionality
function uploadDocument() {
  const input = document.createElement("input")
  input.type = "file"
  input.multiple = true
  input.accept = ".pdf,.doc,.docx,.xls,.xlsx"

  input.onchange = (e) => {
    const files = Array.from(e.target.files)
    const documentsList = document.getElementById("documents-list")

    files.forEach((file) => {
      const docItem = document.createElement("div")
      docItem.className = "document-item"
      docItem.innerHTML = `
        <div class="doc-icon">📄</div>
        <div class="doc-info">
          <div class="doc-name">${file.name}</div>
          <div class="doc-size">${formatFileSize(file.size)}</div>
        </div>
        <div class="doc-actions">
          <button class="btn-icon" onclick="viewDocument('${file.name}')">👁️</button>
          <button class="btn-icon" onclick="downloadDocument('${file.name}')">⬇️</button>
          <button class="btn-icon delete" onclick="deleteDocument(this)">🗑️</button>
        </div>
      `
      documentsList.appendChild(docItem)
    })

    showNotification(`${files.length} document(s) uploaded successfully`)
  }

  input.click()
}

function formatFileSize(bytes) {
  if (bytes === 0) return "0 Bytes"
  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}

function viewDocument(filename) {
  showNotification(`Opening ${filename}...`)
}

function downloadDocument(filename) {
  showNotification(`Downloading ${filename}...`)
}

function deleteDocument(button) {
  if (confirm("Are you sure you want to delete this document?")) {
    button.closest(".document-item").remove()
    showNotification("Document deleted")
  }
}

// Chat functionality
function sendMessage() {
  const input = document.getElementById("chat-input")
  const message = input.value.trim()

  if (!message) return

  const chatMessages = document.getElementById("chat-messages")

  // Add user message
  const userMessage = document.createElement("div")
  userMessage.className = "message user-message"
  userMessage.innerHTML = `
    <div class="message-content">${message}</div>
    <div class="message-time">${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
  `
  chatMessages.appendChild(userMessage)

  // Clear input
  input.value = ""

  // Simulate response
  setTimeout(() => {
    const responses = [
      "Thanks for the update. I'll review the documents and get back to you.",
      "That sounds reasonable. Let me discuss with my team and respond by tomorrow.",
      "I have a few questions about the financials. Can we schedule a call?",
      "The terms look good. I'm ready to move forward with due diligence.",
      "I'll need to see the customer contracts before proceeding.",
    ]

    const botMessage = document.createElement("div")
    botMessage.className = "message bot-message"
    botMessage.innerHTML = `
      <div class="message-content">${responses[Math.floor(Math.random() * responses.length)]}</div>
      <div class="message-time">${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
    `
    chatMessages.appendChild(botMessage)

    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight
  }, 1000)

  // Scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight
}

// Notification system
function showNotification(message, type = "success") {
  const notification = document.createElement("div")
  notification.className = `notification ${type}`
  notification.textContent = message

  document.body.appendChild(notification)

  // Trigger animation
  setTimeout(() => notification.classList.add("show"), 100)

  // Remove after 3 seconds
  setTimeout(() => {
    notification.classList.remove("show")
    setTimeout(() => notification.remove(), 300)
  }, 3000)
}

// Deal timeline functionality
function addMilestone() {
  const title = prompt("Enter milestone title:")
  if (!title) return

  const date = prompt("Enter target date (YYYY-MM-DD):")
  if (!date) return

  const timeline = document.getElementById("deal-timeline")
  const milestone = document.createElement("div")
  milestone.className = "timeline-item"
  milestone.innerHTML = `
    <div class="timeline-marker"></div>
    <div class="timeline-content">
      <div class="timeline-title">${title}</div>
      <div class="timeline-date">Target: ${new Date(date).toLocaleDateString()}</div>
      <div class="timeline-status pending">Pending</div>
    </div>
    <button class="btn-icon" onclick="completeMilestone(this)">✓</button>
  `

  timeline.appendChild(milestone)
  showNotification("Milestone added successfully")
}

function completeMilestone(button) {
  const item = button.closest(".timeline-item")
  const status = item.querySelector(".timeline-status")

  status.textContent = "Completed"
  status.className = "timeline-status completed"
  button.style.display = "none"

  showNotification("Milestone marked as completed")
}

// Valuation calculator
function calculateValuation() {
  const revenue = Number.parseFloat(document.getElementById("revenue-input")?.value) || 0
  const ebitda = Number.parseFloat(document.getElementById("ebitda-input")?.value) || 0
  const multiple = Number.parseFloat(document.getElementById("multiple-input")?.value) || 5

  const valuation = ebitda * multiple
  const revenueMultiple = revenue > 0 ? valuation / revenue : 0

  const resultContainer = document.getElementById("valuation-result")
  if (resultContainer) {
    resultContainer.innerHTML = `
      <div class="valuation-summary">
        <div class="valuation-item">
          <span class="label">Estimated Valuation:</span>
          <span class="value">$${valuation.toLocaleString()}</span>
        </div>
        <div class="valuation-item">
          <span class="label">Revenue Multiple:</span>
          <span class="value">${revenueMultiple.toFixed(1)}x</span>
        </div>
        <div class="valuation-item">
          <span class="label">EBITDA Multiple:</span>
          <span class="value">${multiple}x</span>
        </div>
      </div>
    `
  }
}

// Keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Enter to send chat message
  if (e.key === "Enter" && e.target.id === "chat-input") {
    e.preventDefault()
    sendMessage()
  }

  // Escape to close modals
  if (e.key === "Escape") {
    const activeModal = document.querySelector(".modal.active")
    if (activeModal) {
      activeModal.classList.remove("active")
    }
  }

  // Arrow keys for card navigation (when in discover section)
  if (document.getElementById("discover-section")?.classList.contains("active")) {
    if (e.key === "ArrowLeft") {
      swipeCard("reject")
    } else if (e.key === "ArrowRight") {
      swipeCard("accept")
    }
  }
})

// Search functionality
function searchBuyers() {
  const searchTerm = document.getElementById("buyer-search")?.value.toLowerCase()
  if (!searchTerm) return

  showNotification(`Searching for buyers matching "${searchTerm}"...`)

  // Simulate search results
  setTimeout(() => {
    showNotification(`Found 12 buyers matching your criteria`)
  }, 1500)
}

function filterByIndustry(industry) {
  const buttons = document.querySelectorAll(".filter-btn")
  buttons.forEach((btn) => btn.classList.remove("active"))

  event.target.classList.add("active")
  showNotification(`Filtering by ${industry} industry`)
}

// Deal status updates
function updateDealStatus(dealId, status) {
  const statusElement = document.querySelector(`[data-deal-id="${dealId}"] .deal-status`)
  if (statusElement) {
    statusElement.textContent = status
    statusElement.className = `deal-status ${status.toLowerCase().replace(" ", "-")}`
  }

  showNotification(`Deal status updated to: ${status}`)
}

function validateForm(formId) {
  const form = document.getElementById(formId)
  const inputs = form.querySelectorAll("input[required], select[required], textarea[required]")
  let isValid = true

  inputs.forEach((input) => {
    if (!input.value.trim()) {
      input.classList.add("error")
      isValid = false
    } else {
      input.classList.remove("error")
    }
  })

  return isValid
}

// Auto-save functionality
let autoSaveTimer
function autoSave() {
  clearTimeout(autoSaveTimer)
  autoSaveTimer = setTimeout(() => {
    // Simulate saving form data
    const formData = new FormData()
    document.querySelectorAll("input, select, textarea").forEach((input) => {
      if (input.value) {
        formData.append(input.name || input.id, input.value)
      }
    })

    // Show subtle save indicator
    const saveIndicator = document.createElement("div")
    saveIndicator.className = "save-indicator"
    saveIndicator.textContent = "Saved"
    document.body.appendChild(saveIndicator)

    setTimeout(() => saveIndicator.remove(), 2000)
  }, 2000)
}

// Add auto-save listeners
document.addEventListener("input", autoSave)
document.addEventListener("change", autoSave)

document.addEventListener("DOMContentLoaded", () => {
  // Initialize buyer cards
  initializeBuyerCards()

  // Set up initial page state
  showLanding()

  // Add smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({ behavior: "smooth" })
      }
    })
  })

  // Initialize tooltips
  const tooltips = document.querySelectorAll("[data-tooltip]")
  tooltips.forEach((element) => {
    element.addEventListener("mouseenter", showTooltip)
    element.addEventListener("mouseleave", hideTooltip)
  })
})

function showTooltip(e) {
  const tooltip = document.createElement("div")
  tooltip.className = "tooltip"
  tooltip.textContent = e.target.getAttribute("data-tooltip")
  document.body.appendChild(tooltip)

  const rect = e.target.getBoundingClientRect()
  tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + "px"
  tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + "px"
}

function hideTooltip() {
  const tooltip = document.querySelector(".tooltip")
  if (tooltip) {
    tooltip.remove()
  }
}
