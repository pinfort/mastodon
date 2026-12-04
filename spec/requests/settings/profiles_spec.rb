# frozen_string_literal: true

# Fork-specific file. Upstream removed the settings/profile update action in v5.0.0
# (mastodon/mastodon#41815); the fork keeps it because the area picker lives in this form.

require 'rails_helper'

RSpec.describe 'Settings Profiles' do
  let(:user) { Fabricate(:user) }

  before { sign_in user }

  describe 'GET /settings/profile' do
    it 'renders the legacy profile form with the area picker' do
      get settings_profile_path

      expect(response)
        .to have_http_status(200)
      expect(response.body)
        .to include('account[area]')
    end
  end

  describe 'PUT /settings/profile' do
    it 'gracefully handles invalid nested params' do
      put settings_profile_path(account: 'invalid')

      expect(response)
        .to have_http_status(400)
    end

    it 'updates the area and redirects back to the form' do
      put settings_profile_path(account: { area: 2 })

      expect(response)
        .to redirect_to(settings_profile_path)
      expect(user.account.reload.area)
        .to eq 2
    end
  end
end
