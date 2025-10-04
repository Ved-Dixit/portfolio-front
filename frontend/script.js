// This script is a fallback for browsers that might have issues with autoplay.
document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('background-video');
    
    // Attempt to play the video
    const playPromise = video.play();

    if (playPromise !== undefined) {
        playPromise.catch(error => {
            // Autoplay was prevented.
            // This can happen if the video is not muted.
            console.error("Autoplay was prevented:", error);
            // You could show a play button here for the user to manually start the video.
        });
    }

    // Listen for when the video has finished playing
    video.addEventListener('ended', () => {
        console.log('Video has ended.');

        // Add a class to the body to trigger CSS changes
        document.body.classList.add('video-ended');

        // Speak the bulletin text
        speakBulletinText();
    });

    function speakBulletinText() {
        const bulletinP = document.getElementById('bulletin-text');
        const textToSpeak = bulletinP.textContent;
        const utterance = new SpeechSynthesisUtterance(textToSpeak);

        // Use the Speech Synthesis API
        const synth = window.speechSynthesis;

        // --- This is the new part ---
        // When the first speech ends, trigger the next state.
        utterance.onend = () => {
            console.log('First speech finished. Starting second state.');

            // 1. Change the background by adding the new class
            document.body.classList.add('second-state');

            // NEW: Change the bulletin image for Charles
            const bulletinImage = document.getElementById('bulletin-image');
            bulletinImage.src = 'unnamed-2.png';
            bulletinImage.alt = 'Experienced Man';

            // 2. Get the new text from the hidden div
            const secondMessage = document.getElementById('second-message-container').textContent;

            // 3. Update the bulletin paragraph with the new text
            bulletinP.textContent = secondMessage;

            // 4. Speak the new message
            speak(secondMessage, synth);
        };

        // The 'getVoices' method can be asynchronous
        const loadVoices = () => {
            const voices = synth.getVoices();
            // Find a female voice. The exact name can vary by browser/OS.
            // We add more common names to increase the chance of a match.
            const femaleVoice = voices.find(voice => 
                voice.name.includes('Female') || 
                voice.name.includes('Zira') || 
                voice.name.includes('Susan') || 
                voice.name.includes('Samantha') || 
                voice.name.includes('Google US English') || // Often female
                voice.name.includes('Tessa')
            );

            if (femaleVoice) {
                utterance.voice = femaleVoice;
            }
            
            synth.speak(utterance); // This speaks the FIRST message
        };

        // Voices may not be loaded immediately.
        if (synth.getVoices().length !== 0) {
            loadVoices();
        } else {
            synth.onvoiceschanged = loadVoices;
        }
    }

    // A reusable function to speak any text
    function speak(text, synth) {
        const utterance = new SpeechSynthesisUtterance(text);
        const voices = synth.getVoices();
        
        // Find a MALE voice for Charles.
        const maleVoice = voices.find(voice => 
            voice.name.includes('Male') ||
            voice.name.includes('David') ||
            voice.name.includes('Mark') ||
            voice.name.includes('Google US English Male') ||
            voice.name.includes('Alex')
        );

        // Make the voice sound more powerful and experienced
        utterance.pitch = 0.8; // Lower pitch (0 to 2, default is 1)
        utterance.rate = 0.9;  // Slightly slower rate (0.1 to 10, default is 1)

        if (maleVoice) {
            utterance.voice = maleVoice;
        }

        // When the second speech is over, show the options.
        utterance.onend = () => {
            console.log('Second speech finished. Showing options.');
            // Select both option groups and make them visible
            document.getElementById('options-left').classList.add('visible');
            document.getElementById('options-right').classList.add('visible');
        };

        synth.speak(utterance);
    }

    // --- Event listener for the Personal Info button ---
    const personalInfoButton = document.getElementById('btn-personal-info');
    personalInfoButton.addEventListener('click', () => {
        console.log('Personal Info button clicked.');

        // Add a class to the body to trigger the new visual state
        document.body.classList.add('personal-info-active');
    });

    // --- Event listener for the Back button ---
    const backButton = document.getElementById('btn-back');
    backButton.addEventListener('click', () => {
        console.log('Back button clicked.');

        // Remove any active section class to return to the main menu
        document.body.classList.remove('personal-info-active');
        document.body.classList.remove('achievements-active');
        document.body.classList.remove('tech-skills-active');
        document.body.classList.remove('non-tech-skills-active');
        document.body.classList.remove('projects-active');
        document.body.classList.remove('review-active');
    });

    // --- Event listener for the Achievements button ---
    const achievementsButton = document.getElementById('btn-achievements');
    achievementsButton.addEventListener('click', () => {
        console.log('Achievements button clicked.');

        // Add a class to the body to trigger the new visual state
        document.body.classList.add('achievements-active');
    });

    // --- Event listener for the Tech Skills button ---
    const techSkillsButton = document.getElementById('btn-tech-skills');
    techSkillsButton.addEventListener('click', () => {
        console.log('Tech Skills button clicked.');

        // Add a class to the body to trigger the new visual state for tech skills
        document.body.classList.add('tech-skills-active');
    });

    // --- Event listener for the Non-Tech Skills button ---
    const nonTechSkillsButton = document.getElementById('btn-non-tech-skills');
    nonTechSkillsButton.addEventListener('click', () => {
        console.log('Non-Tech Skills button clicked.');

        // Add a class to the body to trigger the new visual state
        document.body.classList.add('non-tech-skills-active');
    });

    // --- Event listener for the Projects button ---
    const projectsButton = document.getElementById('btn-projects');
    projectsButton.addEventListener('click', () => {
        console.log('Projects button clicked.');

        // Add a class to the body to trigger the new visual state
        document.body.classList.add('projects-active');
    });

    // --- Event listener for the Review button ---
    const reviewButton = document.getElementById('btn-review');
    reviewButton.addEventListener('click', () => {
        console.log('Review button clicked.');

        // When the review section is opened, load the comments
        loadPositiveComments();

        // Add a class to the body to trigger the new visual state
        document.body.classList.add('review-active');
    });

    // --- Event listener for the Details button ---
    const detailsButton = document.getElementById('btn-details');
    detailsButton.addEventListener('click', () => {
        console.log('Details button clicked.');
        const detailsText = "Ved's interests have deep roots. His journey into technology began in the fifth grade with IoT-based projects and product design, which gradually evolved into a passion for coding and software programming. He has cultivated many skills along the way. From a young age, he has been an avid chess player, regularly participating in both government and private competitions. The same dedication applies to his pursuits in swimming and martial arts. He also has a keen interest in business and emerging technologies, reading extensively on the subjects. Gifted with a great voice, he communicates professionally and effectively with others.";
        
        speakWithFemaleVoice(detailsText);
    });

    // --- Event listener for the Achievements Details button ---
    const achievementsDetailsButton = document.getElementById('btn-achievements-details');
    achievementsDetailsButton.addEventListener('click', () => {
        console.log('Achievements Details button clicked.');
        const achievementsDetailsText = "The 5th-grade competition marked the beginning of Ved's journey in the tech sector, becoming a true milestone for him. After that, he continued to excel in the field. He has also won numerous awards in chess and earned several belts in martial arts.";
        
        speakWithFemaleVoice(achievementsDetailsText);
    });

    // --- Event listener for the Tech Skills Details button ---
    const techSkillsDetailsButton = document.getElementById('btn-tech-skills-details');
    techSkillsDetailsButton.addEventListener('click', () => {
        console.log('Tech Skills Details button clicked.');
        const techSkillsDetailsText = "Ved began developing his tech skills from a very young age, but his first real interaction with software was in the 8th grade when he started learning to code on Sololearn. After some gaps due to board exams and pre-college admissions, he gradually shifted to more advanced learning through Coursera. He has also read many coding-related books and documents, keeping a vast variety of e-notes with him. He is fond of practicing his skills by applying them to real-world applications.";
        
        speakWithFemaleVoice(techSkillsDetailsText);
    });

    // --- Event listener for the Non-Tech Skills Details button ---
    const nonTechSkillsDetailsButton = document.getElementById('btn-non-tech-skills-details');
    nonTechSkillsDetailsButton.addEventListener('click', () => {
        console.log('Non-Tech Skills Details button clicked.');
        const nonTechSkillsDetailsText = "Ved has been interested in business studies from the very beginning, perhaps due to his father's business background. He frequently reads books, letters, and research papers on the subject, and learns its concepts from various sources. His other skills have developed over time with consistent practice.";

        speakWithFemaleVoice(nonTechSkillsDetailsText);
    });

    // --- Event listener for the Projects Details button ---
    const projectsDetailsButton = document.getElementById('btn-projects-details');
    projectsDetailsButton.addEventListener('click', () => {
        console.log('Projects Details button clicked.');
        const projectsDetailsText = "Ved was always more interested in building real-world projects instead of just reading and learning. He brought a sense of curiosity to every project, always asking what was missing and what more could possibly be done. Whether there were resource constraints or not, he always continued with the idea.";

        speakWithFemaleVoice(projectsDetailsText);
    });

    // A reusable function to speak text with a female voice
    function speakWithFemaleVoice(text) {
        const utterance = new SpeechSynthesisUtterance(text);
        const synth = window.speechSynthesis;

        const setVoiceAndSpeak = () => {
            const voices = synth.getVoices();
            const femaleVoice = voices.find(voice => 
                voice.name.includes('Female') || 
                voice.name.includes('Zira') || 
                voice.name.includes('Susan') || 
                voice.name.includes('Samantha') || 
                voice.name.includes('Google US English') ||
                voice.name.includes('Tessa')
            );

            if (femaleVoice) {
                utterance.voice = femaleVoice;
            }
            
            // Adjust pitch and rate for a "sweet teacher" voice
            utterance.pitch = 1.2; // Slightly higher, sweeter pitch (0 to 2, default is 1)
            utterance.rate = 0.9;  // Slower, clearer speaking rate (0.1 to 10, default is 1)

            synth.cancel(); // Stop any other speech before starting
            synth.speak(utterance);
        };

        // Voices may not be loaded immediately
        if (synth.getVoices().length !== 0) {
            setVoiceAndSpeak();
        } else {
            synth.onvoiceschanged = setVoiceAndSpeak;
        }
    }

    // --- Certificate Modal Logic ---
    const certLink = document.getElementById('google-cert-link');
    const certModal = document.getElementById('certificate-modal');
    const closeModalBtn = document.getElementById('modal-close-btn');

    certLink.addEventListener('click', () => {
        certModal.classList.add('visible');
    });

    closeModalBtn.addEventListener('click', () => {
        certModal.classList.remove('visible');
    });

    // Also close modal by clicking on the background
    certModal.addEventListener('click', (e) => {
        if (e.target === certModal) {
            certModal.classList.remove('visible');
        }
    });

    // --- Review Form and Feed Logic ---
    const reviewForm = document.getElementById('review-form');

    reviewForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Prevent default page reload

        const ratingInput = reviewForm.querySelector('input[name="rating"]:checked');
        if (!ratingInput) {
            alert('Please select a star rating.');
            return;
        }
        const rating = ratingInput.value;
        const comment = document.getElementById('review-comment').value;
        const name = document.getElementById('review-name').value;
        const position = document.getElementById('review-position').value;
        const connection_detail = document.getElementById('review-connection').value;

        try {
            const response = await fetch('https://portfolio-backend-jn34.onrender.com/api/reviews', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ rating, comment, name, position, connection_detail }),
            });

            if (!response.ok) {
                throw new Error('Something went wrong with the submission.');
            }

            // Clear the form and reload comments to show the new one (if positive)
            reviewForm.reset();
            loadPositiveComments();
            alert('Thank you for your review!');

        } catch (error) {
            console.error('Failed to submit review:', error);
            alert('Failed to submit review. Please try again.');
        }
    });

    async function loadPositiveComments() {
        const feedContainer = document.getElementById('comment-feed-container');
        feedContainer.innerHTML = '<h3>Community Reviews</h3>'; // Reset and add title

        try {
            const response = await fetch('https://portfolio-backend-jn34.onrender.com/api/reviews');
            if (!response.ok) {
                throw new Error('Could not fetch reviews.');
            }
            const reviews = await response.json();

            if (reviews.length === 0) {
                feedContainer.innerHTML += '<p>No reviews yet. Be the first!</p>';
                return;
            }

            reviews.forEach(review => {
                const card = document.createElement('div');
                card.className = 'comment-card';
                
                const ratingStars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);

                let authorHTML = '';
                if (review.name) {
                    authorHTML = `<p class="comment-author">- ${review.name}`;
                    if (review.position) authorHTML += `, ${review.position}`;
                    authorHTML += `</p>`;
                }

                card.innerHTML = `
                    <div class="comment-rating">${ratingStars}</div>
                    <p class="comment-text">${review.comment}</p>
                    ${authorHTML}
                `;
                feedContainer.appendChild(card);
            });
        } catch (error) {
            console.error('Failed to load comments:', error);
            feedContainer.innerHTML += '<p>Could not load reviews at this time.</p>';
        }
    }
});
