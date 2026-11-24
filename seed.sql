-- Made-up demonstration records. scripts/setup-db.js runs this only when the table is empty.
INSERT INTO records (title, category, description, status) VALUES
  ('Broken classroom light', 'Electrical', 'The light in Room B12 does not switch on.', 'Pending'),
  ('Leaking tap in library toilet', 'Plumbing', 'The tap in the ground floor library toilet drips all day.', 'In progress'),
  ('Broken lecture desk', 'Furniture', 'Two desks in Lecture Hall 3 have loose legs and wobble.', 'Pending'),
  ('Flickering corridor tube light', 'Electrical', 'The tube light outside the Computer Lab flickers at night.', 'Completed'),
  ('Blocked sink in hostel kitchen', 'Plumbing', 'Water drains very slowly in the Block C hostel kitchen sink.', 'In progress'),
  ('Missing chair in seminar room', 'Furniture', 'Seminar Room 2 is short of six chairs for the weekly class.', 'Pending'),
  ('Socket not working in office', 'Electrical', 'The wall socket in the Registry office gives no power.', 'Completed'),
  ('Burst pipe near cafeteria', 'Plumbing', 'Water is spilling from a pipe behind the cafeteria building.', 'In progress');
