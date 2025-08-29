# Contributing to Narasi Novels

Terima kasih atas minat Anda untuk berkontribusi pada Narasi Novels! 🎉

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Process](#development-process)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Documentation](#documentation)

## 📜 Code of Conduct

Project ini mengikuti [Contributor Covenant](https://www.contributor-covenant.org/) Code of Conduct. Dengan berpartisipasi, Anda diharapkan menjunjung kode etik ini.

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 atau lebih baru
- npm, yarn, atau pnpm
- Git
- Akun Supabase dan Clerk (untuk testing)

### Setup Development Environment

1. **Fork repository** dan clone ke local machine Anda:
```bash
git clone https://github.com/your-username/narasi-novels.git
cd narasi-novels
```

2. **Install dependencies**:
```bash
npm install
```

3. **Setup environment variables**:
```bash
cp .env.example .env.local
# Edit .env.local dengan credentials Anda
```

4. **Run development server**:
```bash
npm run dev
```

## 🔄 Development Process

### Branch Strategy

- `main` - Production branch
- `develop` - Development branch
- `feature/feature-name` - Feature branches
- `bugfix/bug-description` - Bug fix branches
- `hotfix/critical-fix` - Critical fixes

### Workflow

1. **Create feature branch** dari `develop`:
```bash
git checkout develop
git pull origin develop
git checkout -b feature/your-feature-name
```

2. **Develop your feature** dengan commits yang descriptive
3. **Test thoroughly** sebelum submit
4. **Create pull request** ke `develop` branch

## 🔍 Pull Request Process

### Before Submitting

- [ ] Code follows project coding standards
- [ ] All tests pass
- [ ] Documentation updated (jika perlu)
- [ ] No console.log atau debug code
- [ ] Responsive design tested
- [ ] Accessibility considerations

### PR Template

```markdown
## 📝 Description
Brief description of changes

## 🔄 Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## 🧪 Testing
- [ ] Unit tests pass
- [ ] E2E tests pass
- [ ] Manual testing completed

## 📱 Screenshots
(If applicable)

## 📋 Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes
```

### Review Process

1. **Automated checks** must pass (ESLint, tests)
2. **Code review** by maintainers
3. **Testing** in staging environment
4. **Approval** and merge

## 💻 Coding Standards

### JavaScript/React

```javascript
// ✅ Good
const fetchNovels = async (filters = {}) => {
  try {
    const response = await api.get('/novels', { params: filters })
    return response.data
  } catch (error) {
    console.error('Error fetching novels:', error)
    throw error
  }
}

// ❌ Bad
const fetchNovels = async (filters) => {
  const response = await api.get('/novels', { params: filters })
  return response.data
}
```

### Components

```jsx
// ✅ Good - Descriptive props, proper error handling
export function NovelCard({ novel, onLike, className }) {
  const [isLiking, setIsLiking] = useState(false)
  
  const handleLike = async () => {
    setIsLiking(true)
    try {
      await onLike(novel.id)
    } catch (error) {
      toast.error('Failed to like novel')
    } finally {
      setIsLiking(false)
    }
  }
  
  return (
    <div className={cn('novel-card', className)}>
      {/* Component content */}
    </div>
  )
}
```

### CSS/Tailwind

```jsx
// ✅ Good - Consistent spacing, responsive
<div className="p-4 sm:p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">
    Title
  </h2>
</div>

// ❌ Bad - Inconsistent, not responsive
<div className="p-3 bg-white rounded shadow">
  <h2 className="text-lg font-bold mb-2">Title</h2>
</div>
```

### File Naming

- **Components**: PascalCase (`NovelCard.jsx`)
- **Pages**: lowercase with hyphens (`create-novel.jsx`)
- **Utilities**: camelCase (`formatDate.js`)
- **Constants**: UPPER_SNAKE_CASE (`API_ENDPOINTS.js`)

### Import Order

```javascript
// 1. React/Next.js imports
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

// 2. Third-party libraries
import { toast } from 'react-hot-toast'
import { useUser } from '@clerk/nextjs'

// 3. Internal components
import { Button } from '@/components/ui/Button'
import { NovelCard } from '@/components/novels/NovelCard'

// 4. Utilities and constants
import { cn } from '@/lib/utils'
import { API_ENDPOINTS } from '@/lib/constants'
```

## 🧪 Testing

### Running Tests

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:coverage
```

### Writing Tests

```javascript
// Component test example
import { render, screen, fireEvent } from '@testing-library/react'
import { NovelCard } from '../NovelCard'

describe('NovelCard', () => {
  const mockNovel = {
    id: 1,
    title: 'Test Novel',
    author: { name: 'Test Author' }
  }

  it('renders novel title', () => {
    render(<NovelCard novel={mockNovel} />)
    expect(screen.getByText('Test Novel')).toBeInTheDocument()
  })

  it('calls onLike when like button clicked', () => {
    const mockOnLike = jest.fn()
    render(<NovelCard novel={mockNovel} onLike={mockOnLike} />)
    
    fireEvent.click(screen.getByLabelText('Like'))
    expect(mockOnLike).toHaveBeenCalledWith(1)
  })
})
```

### API Tests

```javascript
// API route test
import { POST } from '../app/api/novels/route'

describe('/api/novels', () => {
  it('creates novel successfully', async () => {
    const request = new Request('http://localhost/api/novels', {
      method: 'POST',
      body: JSON.stringify({
        title: 'Test Novel',
        description: 'Test description',
        category: 'Romance'
      })
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.success).toBe(true)
  })
})
```

## 📚 Documentation

### Code Comments

```javascript
/**
 * Fetches novels with optional filtering and pagination
 * @param {Object} options - Query options
 * @param {string} options.category - Filter by category
 * @param {string} options.search - Search term
 * @param {number} options.limit - Number of results per page
 * @param {number} options.page - Page number
 * @returns {Promise<Object>} Novels data with pagination info
 */
export async function fetchNovels(options = {}) {
  // Implementation
}
```

### Component Documentation

```jsx
/**
 * NovelCard component for displaying novel information
 * 
 * @component
 * @example
 * const novel = {
 *   id: 1,
 *   title: 'My Novel',
 *   author: { name: 'Author Name' }
 * }
 * return (
 *   <NovelCard novel={novel} onLike={handleLike} />
 * )
 */
export function NovelCard({ novel, onLike, className }) {
  // Component implementation
}
```

### README Updates

Jika Anda menambahkan fitur baru:
1. Update bagian "Features" di README.md
2. Tambahkan contoh penggunaan jika perlu
3. Update API documentation jika menambah endpoint

## 🐛 Bug Reports

### Before Reporting

- [ ] Check existing issues
- [ ] Reproduce the bug
- [ ] Test in different browsers/devices
- [ ] Check console for errors

### Bug Report Template

```markdown
## 🐛 Bug Description
Clear description of the bug

## 🔄 Steps to Reproduce
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

## 💭 Expected Behavior
What should happen

## 📱 Environment
- OS: [e.g. iOS, Windows 10]
- Browser: [e.g. chrome, safari]
- Version: [e.g. 22]
- Device: [e.g. iPhone6, Desktop]

## 📋 Additional Context
Screenshots, console logs, etc.
```

## 💡 Feature Requests

### Feature Request Template

```markdown
## 🚀 Feature Description
Clear description of the feature

## 💡 Motivation
Why is this feature needed?

## 📝 Detailed Description
Detailed explanation of the feature

## 🎨 Mockups/Examples
Visual examples if applicable

## 📋 Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2
```

## 🏷️ Commit Messages

Gunakan [Conventional Commits](https://www.conventionalcommits.org/):

```bash
# Format: type(scope): description

feat(novels): add search functionality
fix(auth): resolve login redirect issue
docs(readme): update installation steps
style(ui): improve button hover states
refactor(api): simplify error handling
test(novels): add unit tests for NovelCard
```

### Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting, missing semi colons, etc
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `test`: Adding missing tests
- `chore`: Maintain

## 🎯 Areas for Contribution

### High Priority
- [ ] Mobile responsive improvements
- [ ] Accessibility enhancements
- [ ] Performance optimizations
- [ ] Test coverage improvements

### Medium Priority
- [ ] Additional novel categories
- [ ] Social sharing features
- [ ] Reading statistics
- [ ] Export/import functionality

### Low Priority
- [ ] Themes and customization
- [ ] Advanced search filters
- [ ] Novel recommendations
- [ ] Gamification features

## 🤝 Getting Help

- **GitHub Discussions** - General questions
- **GitHub Issues** - Bug reports and feature requests
- **Discord** - Real-time chat (coming soon)
- **Email** - contribute@narasiovels.com

## 🙏 Recognition

Contributors will be:
- Added to Contributors section in README
- Mentioned in release notes
- Given appropriate GitHub badges
- Invited to contributor Discord channel

---

Terima kasih telah berkontribusi pada Narasi Novels! 🚀