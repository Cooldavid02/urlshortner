const express = require('express');
const cors = require('cors');
require('dotenv').config();
const supabase = require('./supabase');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// URL validation function
function isValidUrl(string) {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
}

// Generate short code
function generateShortCode() {
  return Math.random().toString(36).substring(2, 8);
}

// Routes
app.post('/api/shorten', async (req, res) => {
  try {
    const { originalUrl } = req.body;

    // Validate URL
    if (!isValidUrl(originalUrl)) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    // Check if URL already exists
    const { data: existingUrl, error: checkError } = await supabase
      .from('urls')
      .select('*')
      .eq('original_url', originalUrl)
      .single();

    if (existingUrl) {
      return res.json({
        shortUrl: `${req.get('host')}/api/${existingUrl.short_code}`,
        originalUrl: existingUrl.original_url,
        shortCode: existingUrl.short_code,
        clicks: existingUrl.clicks
      });
    }

    // Generate unique short code
    let shortCode;
    let isUnique = false;
    
    while (!isUnique) {
      shortCode = generateShortCode();
      const { data: existingCode } = await supabase
        .from('urls')
        .select('short_code')
        .eq('short_code', shortCode)
        .single();
      isUnique = !existingCode;
    }

    // Create new URL
    const { data: newUrl, error: insertError } = await supabase
      .from('urls')
      .insert([
        {
          original_url: originalUrl,
          short_code: shortCode,
          clicks: 0
        }
      ])
      .select()
      .single();

    if (insertError) throw insertError;

    res.json({
      shortUrl: `${req.get('host')}/api/${newUrl.short_code}`,
      originalUrl: newUrl.original_url,
      shortCode: newUrl.short_code,
      clicks: newUrl.clicks
    });

  } catch (error) {
    console.error('Error shortening URL:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/:code', async (req, res) => {
  try {
    const shortCode = req.params.code;

    // Get URL from database
    const { data: url, error } = await supabase
      .from('urls')
      .select('*')
      .eq('short_code', shortCode)
      .single();

    if (error || !url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    // Update click count
    await supabase
      .from('urls')
      .update({ clicks: url.clicks + 1 })
      .eq('id', url.id);

    // Redirect to original URL
    res.redirect(url.original_url);

  } catch (error) {
    console.error('Error redirecting:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/urls/recent', async (req, res) => {
  try {
    const { data: urls, error } = await supabase
      .from('urls')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);

    if (error) throw error;

    res.json(urls.map(url => ({
      id: url.id,
      originalUrl: url.original_url,
      shortCode: url.short_code,
      clicks: url.clicks,
      createdAt: url.created_at
    })));

  } catch (error) {
    console.error('Error fetching recent URLs:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Health check
app.get('/api/health', async (req, res) => {
  try {
    const { data, error } = await supabase.from('urls').select('count').limit(1);
    
    res.json({ 
      status: 'OK', 
      message: 'URL Shortener API is running with Supabase',
      database: error ? 'Error connecting to Supabase' : 'Connected to Supabase'
    });
  } catch (error) {
    res.status(500).json({ error: 'Database connection failed' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Using Supabase as database`);
});