import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import { STORAGE_KEYS } from '../utils/storage';

describe('PathShaala AI Dashboard', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('loads the Class 10 TG demo with top 3 pathways, non-psychometric disclaimer, and missing-field notices without writing to localStorage', () => {
    render(<App />);

    const demoButtons = screen.getAllByRole('button', {
      name: /Run Demo: Class 10 Student \(Telangana – MPC vs\. BiPC\)/i,
    });
    fireEvent.click(demoButtons[0]);

    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(screen.getByText('Computer Science & AI Engineering (MPC)')).toBeInTheDocument();
    expect(
      screen.getByText('Biomedical/Biotechnology Engineering (MPC or BiPC bridge)')
    ).toBeInTheDocument();
    expect(screen.getByText('Medicine & Allied Health Sciences (BiPC)')).toBeInTheDocument();

    expect(
      screen.getAllByText(/not psychometric, aptitude-certified, or guaranteed/i).length
    ).toBeGreaterThan(0);
    expect(screen.getByText(/Academic Marks \(Skipped\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Telangana ePASS eligibility/i)).toBeInTheDocument();

    // Consent is off by default, so localStorage must remain empty
    expect(window.localStorage.getItem(STORAGE_KEYS.PROFILE)).toBeNull();
    expect(window.localStorage.getItem(STORAGE_KEYS.CONSENT)).toBeNull();
  });

  it('persists profile only after explicit storage consent and deletes all data on Delete My Profile Data', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Profile Setup/i }));

    // Step 1 -> Step 2 -> Step 3 -> Step 4 -> Step 5
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    fireEvent.click(screen.getAllByRole('button', { name: /Skip Optional Fields/i })[0]);
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    fireEvent.click(screen.getAllByRole('button', { name: /Skip Optional Fields/i })[0]);

    const storageConsentCheckbox = screen.getByRole('checkbox', {
      name: /Save profile & roadmap progress locally/i,
    });
    fireEvent.click(storageConsentCheckbox);
    fireEvent.click(screen.getByRole('button', { name: /Apply Profile/i }));

    expect(window.localStorage.getItem(STORAGE_KEYS.PROFILE)).not.toBeNull();
    expect(window.localStorage.getItem(STORAGE_KEYS.CONSENT)).not.toBeNull();

    // Delete from footer control
    const deleteButtons = screen.getAllByRole('button', { name: /Delete My Profile Data/i });
    fireEvent.click(deleteButtons[0]);

    expect(window.localStorage.getItem(STORAGE_KEYS.PROFILE)).toBeNull();
    expect(window.localStorage.getItem(STORAGE_KEYS.CONSENT)).toBeNull();
    expect(screen.getByText(/No Student Profile Loaded Yet/i)).toBeInTheDocument();
  });

  it('enforces separate consent for Career Agent, locks Week 2 until all Week 1 tasks complete, and confirms track switching', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('tab', { name: /Career Agent/i }));

    // Initially gated by separate consent
    expect(screen.getByText(/Consent-Gated Weekly Career Agent/i)).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /Enable Weekly Career Agent \(Grant Separate Consent\)/i })
    );

    // Week 2 must be locked before completing all Week 1 tasks
    expect(
      screen.getByText(/Week 2 Unlocks After All Week 1 Tasks Are Complete/i)
    ).toBeInTheDocument();

    // Complete all 3 Week 1 tasks
    const week1Section = screen.getByRole('region', { name: /Week 1 Foundation Checklist/i });
    const week1Checkboxes = within(week1Section).getAllByRole('checkbox');
    expect(week1Checkboxes).toHaveLength(3);

    week1Checkboxes.forEach((cb) => fireEvent.click(cb));

    // Week 2 should now be unlocked with interactive triggers
    expect(screen.getByText(/Interactive Week 2 Triggers/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Generate Stream Comparison Brief/i }));
    expect(screen.getByText(/Stream Verification Brief/i)).toBeInTheDocument();

    // Attempting to switch tracks opens confirmation modal
    fireEvent.click(
      screen.getByRole('button', { name: /BiPC -> Medicine & Allied Health Sciences/i })
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Confirm Track Switch/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Confirm Switch/i }));
    expect(screen.getByText(/Active Track:/i).parentElement?.textContent).toContain(
      'BiPC -> Medicine & Allied Health Sciences'
    );
  });

  it('displays verified source and official verification required badges in Eligibility & Portals with safe external links', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('tab', { name: /Eligibility/i }));

    expect(screen.getAllByText('[VERIFIED_SOURCE]').length).toBeGreaterThan(0);
    expect(
      screen.getAllByText('[OFFICIAL_VERIFICATION_REQUIRED — Check Official Portal]').length
    ).toBeGreaterThan(0);

    const tgLink = screen.getByRole('link', { name: /Verify TG EAPCET details/i });
    expect(tgLink).toHaveAttribute('href', 'https://tgche.ac.in');
    expect(tgLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(tgLink).toHaveAttribute('target', '_blank');
  });

  it('updates 8-stage roadmap and 7-day exploration progress and reflects in Parent View', () => {
    render(<App />);

    fireEvent.click(
      screen.getAllByRole('button', {
        name: /Run Demo: Class 10 Student \(Telangana – MPC vs\. BiPC\)/i,
      })[0]
    );
    act(() => {
      vi.advanceTimersByTime(200);
    });

    // Toggle a milestone in 8-stage Roadmap
    fireEvent.click(screen.getByRole('tab', { name: /8-Stage Roadmap/i }));
    fireEvent.click(
      screen.getByRole('checkbox', { name: /Complete Class 10 Board preparation/i })
    );
    expect(screen.getByText(/1 of 24 milestones completed/i)).toBeInTheDocument();

    // Toggle Day 1 in Learn & Upskill
    fireEvent.click(screen.getByRole('tab', { name: /Learn & Upskill/i }));
    fireEvent.click(
      screen.getByRole('checkbox', { name: /Mark Day 1: Audit Class 10 Math vs\. Biology Curiosity/i })
    );
    expect(screen.getByText(/1 \/ 7 days completed/i)).toBeInTheDocument();

    // Switch state to AP and open Parent View
    fireEvent.click(screen.getByRole('button', { name: /Andhra Pradesh \(AP\)/i }));
    fireEvent.click(screen.getByRole('button', { name: /Switch to Parent View/i }));

    expect(screen.getByText(/Pathways, Timelines, Backup Routes & Progress/i)).toBeInTheDocument();
    expect(screen.getByText(/1 \/ 24 milestones/i)).toBeInTheDocument();
    expect(screen.getByText(/1 \/ 7 days/i)).toBeInTheDocument();
    expect(screen.getByText(/AP POLYCET & AP ECET/i)).toBeInTheDocument();
    expect(screen.getAllByText(/AP Jnanabhumi/i).length).toBeGreaterThan(0);
  });
});
