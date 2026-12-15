DO $$

DECLARE
  calendar_id INTEGER;

BEGIN
  SELECT id INTO calendar_id
  FROM advent.advent_calendars
  WHERE title = 'Advent Calendar Art';

-- Replace picture_url with the actual picture URLs for each door
INSERT INTO advent.doors (advent_calendar_id, door_number, position, picture_url)
VALUES
  (calendar_id, 1, 1, 'brabazon_temple.png'),
  (calendar_id, 2, 8, 'cezanne_vase.png'),
  (calendar_id, 3, 20, 'renoir_woman_with_vase.png'),   
  (calendar_id, 4, 13, 'monet_field.png'),
  (calendar_id, 5, 4, 'degas_ballett.png'),
  (calendar_id, 6, 24, 'harnly_bar.png'),
  (calendar_id, 7, 18, 'renoir_girl_side_profile.png'),
  (calendar_id, 8, 6, 'havell_birds_on_branch.png'),
  (calendar_id, 9, 23, 'sargent_statues.png'),
  (calendar_id, 10, 21, 'renoir_young_girl.png'),
  (calendar_id, 11, 7, 'havell_ducks.png'),
  (calendar_id, 12, 2, 'isabey_drawing_landscape.png'),
  (calendar_id, 13, 9, 'manet_dog.png'),
  (calendar_id, 14, 12, 'monet_cathedral_view.png'),
  (calendar_id, 15, 3, 'beach.png'),
  (calendar_id, 16, 14, 'monet_sunflowers.png'),
  (calendar_id, 17, 17, 'perseus.png'),
  (calendar_id, 18, 16, 'renoir_ballett_girl.png'),
  (calendar_id, 19, 22, 'renoir_family.png'),
  (calendar_id, 20, 10, 'manet_park.png'),
  (calendar_id, 21, 19, 'renoir_woman_playing_guitar.png'),
  (calendar_id, 22, 11, 'manet_vase.png'),
  (calendar_id, 23, 15, 'renoir_young_girl_garden.png'),
  (calendar_id, 24, 5, 'van_gogh_self_portrait.png');

END $$;

