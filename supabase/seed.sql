-- ArqNTH Designs LLP — Supabase Seed Data
-- Extracted from Google Stitch Project 10689481584834279515

-- Insert Team Members
INSERT INTO public.team (name, role, credentials, biography, image_url, sort_order, is_published)
VALUES
(
  'Nitin Nathani',
  'Founding Partner & Principal Architect',
  'AIA, IIA, M.Arch (Cornell University)',
  'Nitin guides the conceptual trajectory and tectonic philosophy of ArqNTH Designs. With over two decades of architectural research across South Asia and Europe, his work centers on radical spatial minimalism, raw material provenance, and climate-induced tectonic massing.',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCquTqjMTkMojcpluJbF0n_8MKKLyhb0_NAOo5hchJShJzVO1dcuqUah3Z5MQdz7DuN_FKOXXDloYQ48tMzM3lb_Zm1eIhU2Jo19xySXkqei6ehUoGbTLOgeLf67u1fN0sMV0gcDdwHhX-SntUGT2IQHalEuhRa3luCinlerrVQ9kmV8HOBml30BrkvNWzfB5ckN4AOjG6opbktrfkAkhjUXvGxdUr9AL0EEEqE5e-9',
  1,
  true
),
(
  'Aarohi Tandon',
  'Founding Partner & Technical Director',
  'IIA, B.Arch (CEPT Ahmedabad)',
  'Aarohi directs technical execution, structural engineering coordination, and material fabrication across all atelier commissions. Trained at CEPT Ahmedabad, she combines rigorous detailing with deep knowledge of traditional Indian stonecraft, joinery, and sustainable lime chemistry.',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCtYwf7YnILbO5j28s_fK2GQ9Ah5LG65jIptTrDLcS0_N8JAKq8FGZIL-jumx76KaQeezAru1MThvzv-QGX1QIdu5Vn5-QIUjv9a6zoEvxaKxkApMZuxvQIrv8XaAmBkHdpivX_HbPc0M5O5I4bpUETcCZSx0WhuE9K0dLHf2L7vKI4ObTxu6xUgxwy72RfruBd2AEjvw398s9DzvOEFYnnoUEG_HjjLUF6b-UcSM62',
  2,
  true
)
ON CONFLICT DO NOTHING;

-- Insert Careers
INSERT INTO public.careers (title, location, department, commitment, description, application_instructions, responsibilities, qualifications, is_open)
VALUES
(
  'Senior Project Architect',
  'New Delhi Atelier',
  'Design & Construction Administration',
  'Full-Time Resident',
  'Seeking a licensed architect with 6–9 years of documented experience overseeing complex monolithic concrete, stone masonry, and high-end residential commissions from inception through site execution.',
  'Submit an email to careers@arqnth.com titled ''Application: Senior Project Architect — [Your Name]''. Attach a curated PDF portfolio (max 15MB) emphasizing technical construction drawings, joinery details, and completed built works.',
  '["Lead coordination between structural, MEP, and landscape consultant teams.", "Direct site supervision and strict quality control on cast-in-place concrete pours and stonework.", "Mentor junior architects and intern draftsmen within the studio atelier."]'::jsonb,
  '["B.Arch or M.Arch with Council of Architecture (COA) registration.", "Proficiency in AutoCAD, Rhino, Revit, and physical prototyping.", "Demonstrated experience in high-end bespoke detailing and client liaison."]'::jsonb,
  true
),
(
  'Architectural Intern / Physical Model Maker',
  'New Delhi Atelier',
  'Design Research & Model Shop',
  '6-Month Full-Time Internship',
  'We are seeking an inquisitive architecture student or recent graduate with exceptional physical craftsmanship skills for wood, plaster, and concrete model casting in our studio workshop.',
  'Send portfolio and resume demonstrating physical model craftsmanship, hand sketches, and structural drawing comprehension to careers@arqnth.com.',
  '["Fabricate spatial study models at scales 1:200, 1:50, and 1:10 using basswood, cast plaster, and concrete.", "Support design teams with 3D modeling and diagrammatic presentation plates.", "Maintain the physical material archive and specimen register."]'::jsonb,
  '["Currently enrolled in or recently graduated from an accredited architecture program.", "Dexterity in wood joinery, laser cutting, casting, and workshop safety."]'::jsonb,
  true
),
(
  'Computational Designer & Façade Specialist',
  'Bengaluru Workshop / Remote Hybrid',
  'Computational Geometry & Thermal Modeling',
  'Full-Time',
  'Looking for a computational specialist to lead parametric modeling of climate-responsive terracotta screens, aerodynamic air-flow studies, and digital fabrication file preparation.',
  'Submit algorithmic script repositories, sample parametric studies, and CV to careers@arqnth.com.',
  '["Develop parametric algorithms for jali porosity and solar shading optimization.", "Perform microclimate fluid dynamic simulations for passive ventilation corridors.", "Liaise with robotic milling and waterjet fabrication partners."]'::jsonb,
  '["Advanced fluency in Rhino, Grasshopper, Kangaroo, and Ladybug Tools.", "Degree in Architecture or Computational Design."]'::jsonb,
  true
)
ON CONFLICT DO NOTHING;

