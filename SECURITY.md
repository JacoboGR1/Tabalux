# 🔒 Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability in Tabalux, please report it by:

1. **DO NOT** open a public issue
2. Send an email to: security@tabalux.com (or create a private security advisory on GitHub)
3. Include:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

We will respond within 48 hours and work with you to address the issue.

## Security Considerations

### ⚠️ Important: Development vs Production

This repository contains **DEMO/DEVELOPMENT** credentials and secrets that are:
- Documented in [`CREDENCIALES.md`](CREDENCIALES.md)
- Hardcoded in [`auth.py`](auth.py)
- **ONLY for local development and testing**

### 🚨 Before Deploying to Production

**YOU MUST:**

1. **Change the SECRET_KEY**
   ```python
   # In auth.py, replace:
   SECRET_KEY = "tabalux-sas-secret-key-2024"
   
   # With an environment variable:
   SECRET_KEY = os.getenv("SECRET_KEY")
   ```

2. **Use Environment Variables**
   - Never commit real credentials to version control
   - Use `.env` files (already in `.gitignore`)
   - Example `.env` file:
     ```
     SECRET_KEY=your-super-secret-key-here
     DATABASE_URL=postgresql://user:pass@localhost/dbname
     ```

3. **Change All Default Passwords**
   - Remove hardcoded user credentials from `auth.py`
   - Use a proper database with hashed passwords
   - Implement password reset functionality

4. **Use a Real Database**
   - Replace in-memory `USERS_DB` and `TICKETS_DB`
   - Use PostgreSQL, MySQL, or similar
   - Implement proper database migrations

5. **Enable HTTPS**
   - Use SSL/TLS certificates
   - Configure proper CORS policies
   - Set secure cookie flags

6. **Additional Security Measures**
   - Implement rate limiting
   - Add CSRF protection
   - Enable security headers (HSTS, CSP, etc.)
   - Regular security audits
   - Keep dependencies updated

## Known Security Limitations (Development Mode)

- ❌ Hardcoded SECRET_KEY
- ❌ Hardcoded user credentials
- ❌ In-memory data storage (no persistence)
- ❌ No rate limiting
- ❌ No CSRF protection
- ❌ Basic authentication only
- ❌ No password complexity requirements
- ❌ No account lockout mechanism
- ❌ No audit logging

## Security Best Practices

### For Developers

1. **Never commit sensitive data**
   - API keys
   - Passwords
   - Private keys
   - Database credentials

2. **Use the `.gitignore`**
   - Already configured for common sensitive files
   - Add project-specific patterns as needed

3. **Review code for security issues**
   - SQL injection vulnerabilities
   - XSS vulnerabilities
   - Authentication bypasses
   - Authorization issues

4. **Keep dependencies updated**
   ```bash
   pip list --outdated
   pip install --upgrade package-name
   ```

### For Production Deployment

1. **Environment Variables**
   ```python
   import os
   from dotenv import load_dotenv
   
   load_dotenv()
   
   SECRET_KEY = os.getenv("SECRET_KEY")
   DATABASE_URL = os.getenv("DATABASE_URL")
   ```

2. **Secure Configuration**
   ```python
   # Enable HTTPS only
   app.add_middleware(
       HTTPSRedirectMiddleware
   )
   
   # Set secure cookies
   response.set_cookie(
       key="token",
       value=token,
       httponly=True,
       secure=True,
       samesite="strict"
   )
   ```

3. **Database Security**
   - Use connection pooling
   - Implement prepared statements
   - Regular backups
   - Encryption at rest

## Dependency Security

Run security checks regularly:

```bash
# Check for known vulnerabilities
pip install safety
safety check

# Or use pip-audit
pip install pip-audit
pip-audit
```

## Compliance

This application should be configured to comply with:
- GDPR (if handling EU user data)
- CCPA (if handling California user data)
- SOC 2 (for enterprise deployments)
- Industry-specific regulations

## Security Updates

We will publish security updates through:
- GitHub Security Advisories
- Release notes
- Email notifications (for registered users)

## Contact

For security concerns:
- Email: security@tabalux.com
- GitHub: [@JacoboGR1](https://github.com/JacoboGR1)

---

**Remember: This is a development/demo application. Never use the default credentials or configuration in production!**