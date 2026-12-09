# Builds the site, both locally and on GitHub (see .github/workflows/pages.yml).
#   First time:  bundle install
#   Preview:     bundle exec jekyll serve   ->  http://localhost:4000
#   Update all:  bundle update
source "https://rubygems.org"

gem "jekyll", "~> 4.4"

# Windows needs these for timezone data
platforms :windows, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

# Liquid 4 (used by Jekyll 4.4) still needs this; Ruby 3.4+ no longer includes it
gem "bigdecimal"
